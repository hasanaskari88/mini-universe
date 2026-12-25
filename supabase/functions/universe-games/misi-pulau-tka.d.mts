export type TkaMissionOption={key:string;text:string};
export type TkaMissionQuestion={id:string;question:string;options:TkaMissionOption[];answerKey:string;explanation:string};
export function normalizeTkaMissionQuestion(payload:unknown):TkaMissionQuestion|null;
export function selectTkaMissionQuestionPack(rows:unknown,runId:string,limit?:number):TkaMissionQuestion[];
export function toPublicTkaMissionQuestion(question:TkaMissionQuestion):{sourceQuestionId:string;question:string;options:string[];answerIndex:number;explanation:string};
