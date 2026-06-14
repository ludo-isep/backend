export class InviteResponseDto {
  inviteToken: string;
  inviteUrl: string;
  expiresAt: Date;

  constructor(inviteToken: string, inviteUrl: string, expiresAt: Date) {
    this.inviteToken = inviteToken;
    this.inviteUrl = inviteUrl;
    this.expiresAt = expiresAt;
  }
}
