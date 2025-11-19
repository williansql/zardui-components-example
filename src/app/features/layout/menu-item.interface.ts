import { ZardIcon } from "@shared/components/icon/icons";

export interface MenuItem{
  icon: ZardIcon;
  label: string;
  submenu?: {label: string}[];
}
