import React, { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { Text } from '@/components/ui/text';
import {
	Actionsheet,
	ActionsheetBackdrop,
	ActionsheetContent,
	ActionsheetDragIndicator,
	ActionsheetDragIndicatorWrapper,
} from '@/components/ui/actionsheet';
import FundDetailDrawer from '@/components/portfolio/fund-detail-drawer';
import { AllFundsHeader } from '@/components/portfolio/all-funds-header';
import { FundFilterChips } from '@/components/portfolio/fund-filter-chips';
import { FundSearchBar } from '@/components/portfolio/fund-search-bar';
import { FundListCountBar } from '@/components/portfolio/fund-list-count-bar';
import { FundListItem } from '@/components/portfolio/fund-list-item';
import {
	FundSortSheet,
	FUND_SORT_OPTIONS,
	type FundSortOption,
} from '@/components/portfolio/fund-sort-sheet';
import { fundKeys, getPaginatedFunds } from '@/api/fund';
import { useFundStore } from '@/stores';
import { useMessage } from '@/context/MessageContext';
import type { FundSubCategoryValue } from '@/enums/funds';
import type { Fund, PaginatedFundsResponse } from '@/types/fund';
import { computeFiveYearReturn } from '@/utils/fund-returns';

const PAGE_SIZE = 20;
const SEARCH_DEBOUNCE_MS = 350;
type ReturnSortState = 'off' | 'desc' | 'asc';

export function AllFundsView() {
	const router = useRouter();
	const { showMessage } = useMessage();

	const [subCategory, setSubCategory] = useState<FundSubCategoryValue | null>(null);
	const [sortOption, setSortOption] = useState<FundSortOption>(FUND_SORT_OPTIONS[0]);
	const [sortSheetOpen, setSortSheetOpen] = useState(false);
	const [returnSort, setReturnSort] = useState<ReturnSortState>('off');
	const [searchInput, setSearchInput] = useState('');
	const [debouncedSearch, setDebouncedSearch] = useState('');
	const [drawerVisible, setDrawerVisible] = useState(false);
	const [selectedFund, setSelectedFund] = useState<Fund | null>(null);

	React.useEffect(() => {
		const trimmed = searchInput.trim();
		if (trimmed === debouncedSearch) return;
		const handle = setTimeout(() => setDebouncedSearch(trimmed), SEARCH_DEBOUNCE_MS);
		return () => clearTimeout(handle);
	}, [searchInput, debouncedSearch]);

	const queryScope = useMemo(
		() => ({
			limit: PAGE_SIZE,
			subCategory: subCategory ?? undefined,
			search: debouncedSearch || undefined,
			sortBy: sortOption.sortBy,
			sortDir: sortOption.sortDir,
		}),
		[subCategory, debouncedSearch, sortOption]
	);

	const query = useInfiniteQuery<PaginatedFundsResponse>({
		queryKey: fundKeys.paginated(queryScope),
		queryFn: ({ pageParam }) =>
			getPaginatedFunds({ ...queryScope, page: (pageParam as number) ?? 1 }),
		initialPageParam: 1,
		getNextPageParam: (lastPage) =>
			lastPage.hasMore ? lastPage.page + 1 : undefined,
	});

	React.useEffect(() => {
		if (query.isError) {
			showMessage({ type: 'error', message: (query.error as any)?.message || 'Failed to load funds' });
		}
	}, [query.isError, query.error, showMessage]);

	const allFunds: Fund[] = useMemo(
		() => query.data?.pages.flatMap((p) => p.funds) ?? [],
		[query.data]
	);

	const total = query.data?.pages[0]?.total ?? 0;

	const displayedFunds = useMemo(() => {
		if (returnSort === 'off') return allFunds;
		const dir = returnSort === 'desc' ? -1 : 1;
		return [...allFunds].sort((a, b) => {
			const ra = computeFiveYearReturn(a) ?? -Infinity;
			const rb = computeFiveYearReturn(b) ?? -Infinity;
			return (ra - rb) * dir;
		});
	}, [allFunds, returnSort]);

	const handleSelectFund = useCallback((fund: Fund) => {
		setSelectedFund(fund);
		useFundStore.getState().setCurrentFund(fund);
		setDrawerVisible(true);
	}, []);

	const handleCloseDrawer = useCallback(() => {
		setDrawerVisible(false);
		setTimeout(() => setSelectedFund(null), 300);
	}, []);

	const handleEndReached = useCallback(() => {
		if (query.hasNextPage && !query.isFetchingNextPage) {
			query.fetchNextPage();
		}
	}, [query]);

	const handleToggleReturnSort = useCallback(() => {
		setReturnSort((prev) => (prev === 'off' ? 'desc' : prev === 'desc' ? 'asc' : 'off'));
	}, []);

	const handleSelectSort = useCallback((opt: FundSortOption) => {
		setSortOption(opt);
		setSortSheetOpen(false);
	}, []);

	return (
		<View style={styles.screen}>
			<AllFundsHeader title="All Mutual Funds" onBack={() => router.back()} />

			<FundFilterChips
				selected={subCategory}
				onSelect={setSubCategory}
				onOpenSort={() => setSortSheetOpen(true)}
				sortLabel="Sort by"
			/>

			<FundSearchBar value={searchInput} onChange={setSearchInput} />

			<FundListCountBar
				total={total}
				onToggleReturnSort={handleToggleReturnSort}
				returnSortActive={returnSort !== 'off'}
			/>

			<FlatList
				style={styles.list}
				contentContainerStyle={displayedFunds.length === 0 ? styles.emptyContent : undefined}
				data={displayedFunds}
				keyExtractor={(item, idx) => item.isin ?? item.id ?? `${item.name}-${idx}`}
				renderItem={({ item }) => <FundListItem fund={item} onPress={handleSelectFund} />}
				ItemSeparatorComponent={ItemSeparator}
				onEndReached={handleEndReached}
				onEndReachedThreshold={0.5}
				initialNumToRender={15}
				windowSize={5}
				ListEmptyComponent={
					query.isLoading ? (
						<View style={styles.state}>
							<ActivityIndicator />
							<Text style={styles.stateText}>Loading funds…</Text>
						</View>
					) : (
						<View style={styles.state}>
							<Text style={styles.stateTitle}>No funds found</Text>
							<Text style={styles.stateText}>Try clearing filters or selecting a different category.</Text>
						</View>
					)
				}
				ListFooterComponent={
					query.isFetchingNextPage ? (
						<View style={styles.footer}>
							<ActivityIndicator />
						</View>
					) : null
				}
			/>

			<FundSortSheet
				isOpen={sortSheetOpen}
				onClose={() => setSortSheetOpen(false)}
				selectedId={sortOption.id}
				onSelect={handleSelectSort}
			/>

			<Actionsheet isOpen={drawerVisible} onClose={handleCloseDrawer}>
				<ActionsheetBackdrop />
				<ActionsheetContent>
					<ActionsheetDragIndicatorWrapper>
						<ActionsheetDragIndicator />
					</ActionsheetDragIndicatorWrapper>
					{selectedFund && <FundDetailDrawer onFundClose={handleCloseDrawer} />}
				</ActionsheetContent>
			</Actionsheet>
		</View>
	);
}

function ItemSeparator() {
	return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: '#ffffff',
	},
	list: {
		flex: 1,
	},
	emptyContent: {
		flexGrow: 1,
		justifyContent: 'center',
	},
	separator: {
		height: 1,
		backgroundColor: '#f1f5f9',
		marginHorizontal: 16,
	},
	state: {
		paddingHorizontal: 24,
		paddingVertical: 48,
		alignItems: 'center',
		gap: 6,
	} as any,
	stateTitle: {
		fontSize: 15,
		fontWeight: '700',
		color: '#0f172a',
	},
	stateText: {
		fontSize: 13,
		color: '#94a3b8',
		textAlign: 'center',
	},
	footer: {
		paddingVertical: 16,
	},
});
