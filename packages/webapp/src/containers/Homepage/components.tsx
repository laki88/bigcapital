// @ts-nocheck
import { isEmpty } from 'lodash';
import { useAbilityContext } from '@/hooks';

export const useFilterShortcutBoxesSection = (section) => {
  const ability = useAbilityContext();

  return section
    .map(({ sectionTitle, shortcuts }) => {
      const shortcut = shortcuts.filter((shortcuts) => {
        return ability.can(shortcuts.ability, shortcuts.subject);
      });
      return {
        sectionTitle: sectionTitle,
        shortcuts: shortcut,
      };
    })
    .filter(({ shortcuts }) => !isEmpty(shortcuts));
};

export const useFilterWorkflowSteps = (steps) => {
  const ability = useAbilityContext();

  return steps.filter(
    (step) => !step.subject || ability.can(step.ability, step.subject),
  );
};

export const useFilterSidebarItems = (items) => {
  const ability = useAbilityContext();

  return items.filter(
    (item) => !item.subject || ability.can(item.ability, item.subject),
  );
};
