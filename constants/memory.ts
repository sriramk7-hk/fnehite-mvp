import { MEMBER_ROLE, MEMORY_FILTER, TIMELINE_ENTRY_TYPE, type MemberRole, type TimelineEntryType } from "@/enums/memory";
import type { FinhitePalette } from "@/constants/theme";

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

export function getTimelineDotColor(theme: FinhitePalette, type: TimelineEntryType): string {
    switch (type) {
        case TIMELINE_ENTRY_TYPE.MEMORY: return theme.gold;
        case TIMELINE_ENTRY_TYPE.AUTO_MILESTONE: return theme.green;
        case TIMELINE_ENTRY_TYPE.EVENT: return theme.coral;
        case TIMELINE_ENTRY_TYPE.MEMBER_JOINED: return theme.primary;
        case TIMELINE_ENTRY_TYPE.GOAL_WON: return theme.coral;
    }
}

export const MONTH_NAMES = [
    "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER",
] as const;
