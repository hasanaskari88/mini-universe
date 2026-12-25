export type MissionQuestion = { id: string; index: number; x: number; z: number; question: string; expression: string; answer?: number; explanation?: string; source?: "tka"; sourceQuestionId?: string; options?: string[]; answerIndex?: number };
export type MissionTkaQuestion = { sourceQuestionId:string; question:string; options:string[]; answerIndex:number; explanation:string };
export type MissionRun = { version: 2; matchId: string; playerId: string; startedAt: number; mapRadius: number; exit: {x:number;z:number}; questions: MissionQuestion[]; position: {x:number;z:number;rotation:number}; completedQuestionIds: string[]; activeQuestionId: string | null; completedActivityStages: number[]; collectedActivityItems: string[]; activityGateProgress: number; wrongAnswers: number; status: "playing" | "won"; elapsedMs: number | null; points: number; questionPackageId?: string };
export function createMissionRun(matchId:string,playerId:string,startedAt?:number):MissionRun;
export function getActiveMissionActivity(run:MissionRun):{id:string;stage:number;type:"treasure"|"obstacle";title:string;description:string;items:{id:string;x:number;z:number}[];progress:number;required:number}|null;
export function advanceMissionActivity(run:MissionRun,itemId:string):{ok:true;run:MissionRun;completed:boolean}|{ok:false;reason:string;run:MissionRun;completed:false};
export function activateMissionQuestion(run:MissionRun,questionId:string):{ok:true;run:MissionRun}|{ok:false;reason:string;run:MissionRun};
export function answerMissionQuestion(run:MissionRun,value:number):{ok:true;correct:boolean;run:MissionRun;explanation:string|null;correctOptionIndex?:number}|{ok:false;reason:string;run:MissionRun};
export function finishMissionRun(run:MissionRun,elapsedMs:number):{ok:true;run:MissionRun}|{ok:false;reason:string;run:MissionRun};
export function getMissionWorldLayout(matchId:string):{radius:number;start:{x:number;z:number};exit:{x:number;z:number};trees:{x:number;z:number}[];questions:{id:string;index:number;x:number;z:number}[]};
export function calculateMissionScore(elapsedMs:number,wrongAnswers?:number):number;
export function getMissionCheckpointTrigger(run: MissionRun, position: {x:number;z:number}, triggeredQuestionId: string | null, radius?: number): {questionId:string|null;resetTriggered:boolean};

export function getMissionExitBearing(position:{x:number;z:number},cameraYaw?:number):number;
export function applyTkaMissionQuestionPack(run:MissionRun,packageId:string,pack:MissionTkaQuestion[]):MissionRun;

export type MissionActivitySnapshot = {version:1;matchId:string;playerId:string;startedAt:number;completedActivityStages:number[];collectedActivityItems:string[];activityGateProgress:number};
export function createMissionActivitySnapshot(run:MissionRun):MissionActivitySnapshot|null;
export function restoreMissionActivitySnapshot(run:MissionRun,snapshot:unknown):MissionRun;
