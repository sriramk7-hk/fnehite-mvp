export interface Member {
  _id: string;
  userName: string;
  email: string;
  role: string;
  imageUrl: string;
}

import type { FormField } from "@/types/component-types";

export const memberFormFields: FormField[] = [
  {
    name: 'userName',
    label: 'Full Name',
    type: 'text',
    placeholder: 'Enter full name',
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'text',
    placeholder: 'Enter email address',
  }
] as const;