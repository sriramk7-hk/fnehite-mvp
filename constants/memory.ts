import { MEMBER_ROLE, MEMORY_FILTER, TIMELINE_ENTRY_TYPE, type MemberRole, type TimelineEntryType } from "@/enums/memory";

export const MEMORY_CTA_COPY = {
    SUCCESS_TITLE: "Investment complete",
    SUCCESS_SUBTITLE: "Your order has been placed successfully.",
    CAPTURE_CTA: "Capture this milestone",
    CAPTURE_HINT: "Add a photo and a story so this moment lives in your Vault.",
    CONTINUE_CTA: "Continue",
    INVESTMENT_BADGE_PREFIX: "Linked to investment",
    MEMBER_JOINED_TITLE: (name: string) => `${name} joined the family`,
    GOAL_WON_TITLE: (goalName: string) => `${goalName} — goal achieved!`,
} as const;

export const ROLE_LABEL: Record<MemberRole, string> = {
    [MEMBER_ROLE.HEAD_OF_FAMILY]: "Head of family",
    [MEMBER_ROLE.CO_INVESTOR]: "Co-investor",
};

export const FILTER_LABEL = {
    [MEMORY_FILTER.ALL]: "All",
    [MEMORY_FILTER.GOAL_WINS]: "Goal wins",
} as const;

export const TIMELINE_DOT_COLOR: Record<TimelineEntryType, string> = {
    [TIMELINE_ENTRY_TYPE.MEMORY]: "#06b6d4",
    [TIMELINE_ENTRY_TYPE.AUTO_MILESTONE]: "#f59e0b",
    [TIMELINE_ENTRY_TYPE.EVENT]: "#a855f7",
    [TIMELINE_ENTRY_TYPE.MEMBER_JOINED]: "#22c55e",
    [TIMELINE_ENTRY_TYPE.GOAL_WON]: "#ec4899",
};

export const MONTH_NAMES = [
    "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER",
] as const;
