import { BaseEntity } from "./Entity";

test("BaseEntityを型エラーなく作成する", () => {
    const entity = new BaseEntity<"unsaved">({
        id: null,
        createdAt: null,
        updatedAt: null,
    });
    expect(entity).toBeInstanceOf(BaseEntity);
});
