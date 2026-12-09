import { IsNotEmpty, IsUUID } from "class-validator";

export class AssignRoleDto {
    @IsNotEmpty({ message: "Role harus diisi" })
    @IsUUID(undefined, { message: "Role harus berupa UUID" })
    readonly role: string;
}