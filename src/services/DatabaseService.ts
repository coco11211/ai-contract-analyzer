import Database from 'better-sqlite3';
import { AnalysisResult } from './ContractAnalyzer';

export class DatabaseService {
  private db: Database.Database;

  constructor(dbPath: string) {
    this.db = new Database(dbPath);
    this.initialize();
  }

  private initialize(): void {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS analyses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        fileName TEXT NOT NULL,
        timestamp INTEGER NOT NULL,
        summary TEXT,
        keyTerms TEXT,
        riskAssessment TEXT,
        clauses TEXT,
        recommendations TEXT,
        fullData TEXT
      )
    `);
  }

  async saveAnalysis(analysis: AnalysisResult): Promise<number> {
    const stmt = this.db.prepare(`
      INSERT INTO analyses (fileName, timestamp, summary, keyTerms, riskAssessment, clauses, recommendations, fullData)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      analysis.fileName,
      analysis.timestamp,
      analysis.summary,
      JSON.stringify(analysis.keyTerms),
      JSON.stringify(analysis.riskAssessment),
      JSON.stringify(analysis.clauses),
      JSON.stringify(analysis.recommendations),
      JSON.stringify(analysis)
    );

    return result.lastInsertRowid as number;
  }

  async getAnalysisHistory(limit: number = 100): Promise<AnalysisResult[]> {
    const stmt = this.db.prepare(`
      SELECT fullData FROM analyses
      ORDER BY timestamp DESC
      LIMIT ?
    `);

    const rows = stmt.all(limit) as Array<{ fullData: string }>;
    return rows.map(row => JSON.parse(row.fullData));
  }

  async deleteAnalysis(id: number): Promise<void> {
    const stmt = this.db.prepare('DELETE FROM analyses WHERE id = ?');
    stmt.run(id);
  }

  close(): void {
    this.db.close();
  }
}
