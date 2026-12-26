import { Component } from '@angular/core';
import { RulesReferencePageNavigationComponent } from '../../shared/page-navigation/page-navigation.component';
import { DynamicContentComponent } from "../../../shared/text-utils/dynamic-component-rendering/dynamic-content.component";
import { ResolveTextKeyPipe } from "../../../shared/text-utils/resolve-text-key";
import { TextProcessorPipe } from "../../../shared/text-utils/text-processor";

import combatRoundJson from "../../../../../../common_resources/core_rules/combat/combat_round.json";

@Component({
  selector: 'app-combat-round-page',
  imports: [RulesReferencePageNavigationComponent, DynamicContentComponent, ResolveTextKeyPipe, TextProcessorPipe],
  templateUrl: './combat-round-page.component.html',
  styleUrl: './combat-round-page.component.scss'
})
export class CombatRoundPageComponent {
  public readonly pageId = 'combat-round';
  public readonly combatRound = combatRoundJson;
}
