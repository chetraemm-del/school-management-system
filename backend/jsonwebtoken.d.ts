declare module "jsonwebtoken" {
  export type JwtPayload = string | Record<string, unknown> | Buffer;

  export function sign(
    payload: string | Record<string, unknown> | Buffer,
    secretOrPrivateKey: string | Buffer,
    options?: Record<string, unknown>,
  ): string;

  export function verify(
    token: string,
    secretOrPrivateKey: string | Buffer,
    options?: Record<string, unknown>,
  ): JwtPayload;
}
