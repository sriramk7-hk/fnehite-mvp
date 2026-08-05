import { useQuery } from '@tanstack/react-query';
import { fetchGoalById, goalKeys } from '@/api/goals';
import { useGoalsStore } from '@/stores/goalsStore';

/**
 * Resolves the currently-preselected goal (set by "Add New Investment" flows).
 * Returns the raw id plus the fetched goal object, without duplicating goal
 * data in the store — the store keeps only the id, this hook fetches the rest
 * from React Query so cache invalidations stay consistent app-wide.
 *
 * Callers typically only need `preselectedGoalId` for gating conditional UI:
 *   const { preselectedGoalId } = usePreselectedGoal();
 *   {preselectedGoalId ? <PreselectedGoalBanner /> : <AdHocLinkPill />}
 */
export function usePreselectedGoal() {
    const preselectedGoalId = useGoalsStore((s) => s.preselectedGoalIdForInvestment);
    const setPreselectedGoalId = useGoalsStore((s) => s.setPreselectedGoalIdForInvestment);

    const query = useQuery({
        queryKey: goalKeys.goalById(preselectedGoalId || ''),
        queryFn: () => fetchGoalById(preselectedGoalId as string),
        enabled: !!preselectedGoalId,
    });

    return {
        preselectedGoalId,
        goal: query.data?.goal,
        isLoading: query.isLoading,
        clearPreselection: () => setPreselectedGoalId(null),
    };
}
