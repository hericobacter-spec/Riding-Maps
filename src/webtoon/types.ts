export type Who = "minjae" | "yuri" | "dohyun";

export type Expr =
  | "neutral"
  | "smile"
  | "soft"
  | "playful"
  | "smirk"
  | "cold"
  | "hurt"
  | "wink"
  | "laugh"
  | "talk"
  | "flat"
  | "surprised"
  | "probe";

export type Outfit = "waiter" | "stage" | "robe" | "casual" | "suit";

export type Arm = "down" | "wave" | "ice" | "tray" | "wrist" | "phone" | "glass";

export type Bg =
  | "night"
  | "club"
  | "backstage"
  | "stage"
  | "vip"
  | "hall"
  | "empty"
  | "black";

export type Fx =
  | "sign"
  | "queue"
  | "mirror"
  | "dancers"
  | "spotlight"
  | "crowd"
  | "door"
  | "vip-table"
  | "gift"
  | "bracelet"
  | "tip"
  | "perfume"
  | "sound"
  | "chairs"
  | "phone-glow"
  | "phone-down"
  | "tableno"
  | "masks"
  | "bass"
  | "stranger"
  | "exit-door"
  | "vip-door"
  | "spark";

export type Actor = {
  who: Who;
  expr?: Expr;
  outfit: Outfit;
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  mode?: "bust" | "full" | "back";
  arm?: Arm;
  front?: boolean;
};

export type Bubble = {
  who: Who | "narration";
  text: string;
  align?: "start" | "end" | "center";
  slot?: "top" | "bottom";
};

export type PhoneMessage = {
  from: "yuri" | "minjae";
  text: string;
};

export type Panel = {
  id: string;
  nav: string;
  bg?: Bg;
  actors?: Actor[];
  fx?: Fx[];
  bubbles?: Bubble[];
  sfx?: string;
  sfxQuiet?: boolean;
  cropY?: number;
  cropH?: number;
  special?: "title" | "end" | "preview" | "phone" | "final";
  kicker?: string;
  stamp?: string;
  phone?: PhoneMessage[];
  scrim?: "normal" | "light" | "none";
  alt?: string;
};
