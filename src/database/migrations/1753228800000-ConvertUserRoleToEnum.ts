import { MigrationInterface, QueryRunner } from 'typeorm';

export class ConvertUserRoleToEnum1753228800000 implements MigrationInterface {
  name = 'ConvertUserRoleToEnum1753228800000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'CREATE TYPE "public"."users_role_enum" AS ENUM (\'admin\', \'user\')',
    );
    await queryRunner.query(
      'ALTER TABLE "users" ALTER COLUMN "role" DROP DEFAULT',
    );
    await queryRunner.query(
      'ALTER TABLE "users" ALTER COLUMN "role" TYPE "public"."users_role_enum" USING "role"::"public"."users_role_enum"',
    );
    await queryRunner.query(
      'ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT \'user\'',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'ALTER TABLE "users" ALTER COLUMN "role" DROP DEFAULT',
    );
    await queryRunner.query(
      'ALTER TABLE "users" ALTER COLUMN "role" TYPE character varying(50) USING "role"::text',
    );
    await queryRunner.query(
      'ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT \'user\'',
    );
    await queryRunner.query('DROP TYPE "public"."users_role_enum"');
  }
}