import { InjectionToken } from "@angular/core";
import { Observable, of } from "rxjs";

import { UserId } from "@bitwarden/common/types/guid";

export type LocalPersonalTotp = (userId: UserId) => Observable<boolean>;

/** Allows a client to opt into local TOTP for an unlocked personal vault. */
export const LOCAL_PERSONAL_TOTP = new InjectionToken<LocalPersonalTotp>("LocalPersonalTotp", {
  providedIn: "root",
  factory: () => () => of(false),
});
