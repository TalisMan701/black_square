export interface IWallet {
  id: string;
  chatId: string;
  balance: number;
  createdAt: string;
  updatedAt: string;
  tokenTypeName: string;
}

export interface IPointWallet {
  id: string;
  chatId: string;
  balance: number;
  pointsMained: number;
}

export interface ITicket {
  id: string;
  chatId: string;
  date: string;
}
