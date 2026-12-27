import { MongoClient } from "mongodb";

// 개발 모드의 핫 리로드 중에도 연결을 하나만 유지하기 위한 캐시
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
  _clicksIndexPromise?: Promise<unknown>;
};

/** MONGODB_URI가 없으면 null을 반환합니다 (빌드·로컬 개발 시 DB 없이도 동작). */
export function getMongoClient(): Promise<MongoClient> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect().catch((error) => {
      // 실패한 연결을 캐시에 남기지 않아야 다음 요청에서 다시 시도할 수 있습니다.
      globalForMongo._mongoClientPromise = undefined;
      throw error;
    });
  }
  return globalForMongo._mongoClientPromise;
}

export async function getClicksCollection() {
  const clientPromise = getMongoClient();
  if (!clientPromise) return null;
  const client = await clientPromise;
  const clicks = client
    .db(process.env.MONGODB_DB ?? "linknamu")
    .collection<{ linkId: string; count: number; updatedAt: Date }>("clicks");

  // 첫 클릭이 동시에 들어와도 링크마다 문서가 하나만 생기도록 고유 인덱스를 둡니다.
  globalForMongo._clicksIndexPromise ??= clicks
    .createIndex({ linkId: 1 }, { unique: true })
    .catch((error) => {
      globalForMongo._clicksIndexPromise = undefined;
      throw error;
    });
  await globalForMongo._clicksIndexPromise;
  return clicks;
}
