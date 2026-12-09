import { IsNotEmpty, IsUUID } from "class-validator";

export class AssignPermissionDto {
    @IsNotEmpty({ message: "Permission harus diisi" })
    @IsUUID(undefined, { message: "Permission harus berupa UUID" })
    readonly permission: string;
}