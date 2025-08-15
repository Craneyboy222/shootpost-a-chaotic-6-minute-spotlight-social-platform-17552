import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialMigration1600000000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TABLE Users (id SERIAL PRIMARY KEY, username VARCHAR UNIQUE, password VARCHAR, profileDecorations JSON, friendsList JSON, createdAt TIMESTAMP)`);
    await queryRunner.query(`CREATE TABLE Posts (id SERIAL PRIMARY KEY, userId INT, content TEXT, contentType VARCHAR, createdAt TIMESTAMP, views INT, comments JSON)`);
    await queryRunner.query(`CREATE TABLE Comments (id SERIAL PRIMARY KEY, postId INT, userId INT, content TEXT, createdAt TIMESTAMP)`);
    await queryRunner.query(`CREATE TABLE ProfileDecorations (id SERIAL PRIMARY KEY, userId INT, type VARCHAR, content TEXT, createdAt TIMESTAMP)`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE ProfileDecorations');
    await queryRunner.query('DROP TABLE Comments');
    await queryRunner.query('DROP TABLE Posts');
    await queryRunner.query('DROP TABLE Users');
  }
}