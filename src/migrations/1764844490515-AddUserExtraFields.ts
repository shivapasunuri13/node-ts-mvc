import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

export class AddUserExtraFields1764844490515 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumns("users", [
      new TableColumn({
        name: "age",
        type: "int",
        isNullable: true,
      }),
      new TableColumn({
        name: "profileImage",
        type: "varchar",
        isNullable: true,
      }),
      new TableColumn({
        name: "lastLoginAt",
        type: "timestamp",
        isNullable: true,
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn("users", "age");
    await queryRunner.dropColumn("users", "profileImage");
    await queryRunner.dropColumn("users", "lastLoginAt");
  }
}
