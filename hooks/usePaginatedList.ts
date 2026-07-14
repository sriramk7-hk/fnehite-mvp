import { useCallback, useEffect, useState } from "react";
import { LIST_PAGE_SIZE } from "@/constants/member-portfolio";

export function usePaginatedList<T>(source: T[], pageSize: number = LIST_PAGE_SIZE) {
	const [visibleCount, setVisibleCount] = useState(pageSize);

	useEffect(() => {
		setVisibleCount(pageSize);
	}, [pageSize, source.length]);

	const visible = source.slice(0, visibleCount);
	const hasMore = visibleCount < source.length;

	const loadMore = useCallback(() => {
		setVisibleCount((current) => {
			if (current >= source.length) return current;
			return Math.min(current + pageSize, source.length);
		});
	}, [pageSize, source.length]);

	return { visible, hasMore, loadMore };
}
