'use client';

import {
	ColumnDef,
	SortingState,
	getCoreRowModel,
	getPaginationRowModel,
	getSortedRowModel,
	sortingFns,
	useReactTable,
	flexRender,
} from "@tanstack/react-table";
import { Fragment, useEffect, useMemo, useState } from "react";
import Select from "react-select";
import DatePicker from "react-datepicker";

export type SelectFilter = {
	type: "select";
	columnId: string;
	label?: string;
	options: Array<{ label: string; value: string }>;
};

export type DateRangeFilter = {
	type: "dateRange";
	columnId: string; // ISO date string or parseable by Date
	label?: string;
};

export type NumberRangeFilter = {
	type: "numberRange";
	columnId: string;
	label?: string;
};

export type CheckboxGroupFilter = {
	type: "checkboxGroup";
	columnId: string;
	label?: string;
	options: Array<{ label: string; value: string }>;
};

export type TextSearchFilter = {
	type: "search";
	placeholder?: string;
};

export type FilterConfig = Array<SelectFilter | DateRangeFilter | NumberRangeFilter | TextSearchFilter | CheckboxGroupFilter>;

export type DataTableProps<TData> = {
	data: TData[];
	columns: ColumnDef<TData, unknown>[];
	pageSizeOptions?: number[];
	initialPageSize?: number;
	filters?: FilterConfig;
	quickFiltersTopBar?: Array<SelectFilter>;
	className?: string;
};

type InternalFilterState = {
	search: string;
	selects: Record<string, string>;
	dateRanges: Record<string, { from?: string; to?: string }>;
	numberRanges: Record<string, { min?: string; max?: string }>;
	checkboxGroups: Record<string, Record<string, boolean>>;
};

function toLowerString(value: unknown): string {
	if (value == null) return "";
	return String(value).toLowerCase();
}

function isValueInDateRange(value: unknown, from?: string, to?: string): boolean {
	if (!value) return false;
	const d = new Date(String(value));
	if (Number.isNaN(d.getTime())) return false;
	const afterFrom = from ? d >= new Date(from) : true;
	const beforeTo = to ? d <= new Date(to) : true;
	return afterFrom && beforeTo;
}

function isValueInNumberRange(value: unknown, min?: string, max?: string): boolean {
	const num = Number(value);
	if (Number.isNaN(num)) return false;
	const geMin = min !== undefined && min !== "" ? num >= Number(min) : true;
	const leMax = max !== undefined && max !== "" ? num <= Number(max) : true;
	return geMin && leMax;
}

export function DataTable<TData>({
	data,
	columns,
	pageSizeOptions = [10, 20, 50],
	initialPageSize = 10,
	filters = [{ type: "search", placeholder: "Search…" }],
	quickFiltersTopBar = [],
	className,
}: DataTableProps<TData>) {
	const [sorting, setSorting] = useState<SortingState>([]);
	const [pageSize, setPageSize] = useState<number>(initialPageSize);
	const [filterState, setFilterState] = useState<InternalFilterState>({
		search: "",
		selects: {},
		dateRanges: {},
		numberRanges: {},
		checkboxGroups: {},
	});
	const [isFilterOpen, setIsFilterOpen] = useState(false);
	const [draftFilter, setDraftFilter] = useState<InternalFilterState>({
		search: "",
		selects: {},
		dateRanges: {},
		numberRanges: {},
		checkboxGroups: {},
	});

	// Compute filtered data client-side
	const filteredData = useMemo(() => {
		let rows = [...data];
		// Text search across all fields (stringified)
		const search = filterState.search.trim().toLowerCase();
		if (search) {
			rows = rows.filter((row) => {
				const record = row as unknown as Record<string, unknown>;
				return Object.values(record).some((v) => toLowerString(v).includes(search));
			});
		}
		// Select filters
		for (const [colId, value] of Object.entries(filterState.selects)) {
			if (!value || value === "__all__") continue;
			rows = rows.filter((row) => {
				const record = row as unknown as Record<string, unknown>;
				return toLowerString(record[colId]) === value.toLowerCase();
			});
		}
		// Checkbox groups (OR within a group)
		for (const [colId, group] of Object.entries(filterState.checkboxGroups)) {
			const selectedValues = Object.entries(group).filter(([, checked]) => checked).map(([v]) => v.toLowerCase());
			if (selectedValues.length === 0) continue;
			rows = rows.filter((row) => {
				const record = row as unknown as Record<string, unknown>;
				return selectedValues.includes(toLowerString(record[colId]));
			});
		}
		// Date ranges
		for (const [colId, { from, to }] of Object.entries(filterState.dateRanges)) {
			if (!from && !to) continue;
			rows = rows.filter((row) => {
				const record = row as unknown as Record<string, unknown>;
				return isValueInDateRange(record[colId], from, to);
			});
		}
		// Number ranges
		for (const [colId, { min, max }] of Object.entries(filterState.numberRanges)) {
			if (!min && !max) continue;
			rows = rows.filter((row) => {
				const record = row as unknown as Record<string, unknown>;
				return isValueInNumberRange(record[colId], min, max);
			});
		}
		return rows;
	}, [data, filterState]);

	const table = useReactTable({
		data: filteredData,
		columns,
		state: { sorting },
		onSortingChange: setSorting,
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		sortingFns: {
			alphanumeric: sortingFns.alphanumeric,
			datetime: sortingFns.datetime,
		},
	});

	// Keep table page size in sync with control
	useEffect(() => {
		table.setPageSize(pageSize);
	}, [pageSize, table]);

	return (
		<div className={`relative ${className ?? ""}`}>
			{/* Top bar with quick filters, search, and filter drawer button */}
			<div className="mb-3 flex flex-wrap items-center justify-between gap-3">
				<div className="flex flex-wrap items-center gap-3">
					{quickFiltersTopBar.map((qf, idx) => {
						const value = filterState.selects[qf.columnId] ?? "__all__";
						const options = qf.options.map((o) => ({ label: o.label, value: o.value }));
						const selected = options.find((o) => o.value === value) ?? null;
						return (
							<div key={`qf-${qf.columnId}-${idx}`} className="flex items-center gap-2">
								<label className="text-sm text-muted-foreground">{qf.label ?? qf.columnId}</label>
								<div className="min-w-[200px]">
									<Select
										options={options}
										value={selected}
										placeholder="All"
										isClearable
										onChange={(opt) =>
											setFilterState((prev) => ({
												...prev,
												selects: { ...prev.selects, [qf.columnId]: opt ? String(opt.value) : "__all__" },
											}))
										}
										styles={{
											control: (base) => ({
												...base,
												minHeight: "36px",
												borderColor: "rgb(var(--color-border) / 1)",
												backgroundColor: "var(--background)",
											}),
											menu: (base) => ({
												...base,
												zIndex: 50,
											}),
										}}
									/>
								</div>
							</div>
						);
					})}
				</div>
				<div className="flex items-center gap-3">
					<input
						type="text"
						placeholder={filters.find((f) => f.type === "search")?.placeholder ?? "Search…"}
						className="premium-input"
						style={{ width: 240, height: 36 }}
						value={filterState.search}
						onChange={(e) => setFilterState((prev) => ({ ...prev, search: e.target.value }))}
					/>
					<button
						type="button"
						className="btn-ghost"
						style={{ height: 36, padding: "0 14px", fontSize: "0.8rem" }}
						onClick={() => {
							setDraftFilter(filterState);
							setIsFilterOpen(true);
						}}
						aria-label="Open filters"
					>
						<span aria-hidden>🔎</span>
						Filters
					</button>
				</div>
			</div>

			<div style={{ overflowX: "auto", borderRadius: 12, border: "1px solid var(--border-subtle)" }}>
				<table style={{ minWidth: "100%", fontSize: "0.875rem", borderCollapse: "separate", borderSpacing: 0 }}>
					<thead>
						{table.getHeaderGroups().map((headerGroup) => (
							<tr key={headerGroup.id}>
								{headerGroup.headers.map((header) => (
									<th
										key={header.id}
										style={{ padding: "10px 16px", textAlign: "left", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--text-muted)", background: "rgba(255,255,255,0.03)", borderBottom: "1px solid var(--border-subtle)", userSelect: "none", whiteSpace: "nowrap" }}
									>
										{header.isPlaceholder ? null : (
											<button
												type="button"
												onClick={header.column.getToggleSortingHandler()}
												style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: "inherit", fontWeight: "inherit", letterSpacing: "inherit", textTransform: "inherit" }}
											>
												{flexRender(header.column.columnDef.header, header.getContext())}
												<span style={{ opacity: 0.5 }}>{{ asc: " ▲", desc: " ▼" }[header.column.getIsSorted() as string] ?? ""}</span>
											</button>
										)}
									</th>
								))}
							</tr>
						))}
					</thead>
					<tbody>
						{table.getRowModel().rows.length ? (
							table.getRowModel().rows.map((row) => (
								<tr key={row.id} style={{ borderBottom: "1px solid var(--border-subtle)", transition: "background 0.15s" }}
									onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.025)")}
									onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
								>
									{row.getVisibleCells().map((cell) => (
										<td key={cell.id} style={{ padding: "12px 16px", fontSize: "0.875rem", color: "var(--text-secondary)" }}>
											{flexRender(cell.column.columnDef.cell, cell.getContext())}
										</td>
									))}
								</tr>
							))
						) : (
							<tr>
								<td colSpan={columns.length} style={{ padding: "32px 16px", textAlign: "center", color: "var(--text-muted)", fontSize: "0.875rem" }}>
									No records found
								</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>

			<div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
				<div style={{ display: "flex", alignItems: "center", gap: 10 }}>
					<select
						style={{ height: 32, padding: "0 10px", background: "rgba(255,255,255,0.04)", border: "1px solid var(--border-subtle)", borderRadius: 8, color: "var(--text-secondary)", fontSize: "0.8rem", outline: "none", cursor: "pointer" }}
						value={pageSize}
						onChange={(e) => setPageSize(Number(e.target.value))}
					>
						{pageSizeOptions.map((size) => (
							<option key={size} value={size} style={{ background: "#111827" }}>
								{size} rows
							</option>
						))}
					</select>
					<PaginationSummary
						tableTotal={filteredData.length}
						pageIndex={table.getState().pagination.pageIndex}
						pageSize={pageSize}
					/>
				</div>
				<NumberedPagination
					pageIndex={table.getState().pagination.pageIndex}
					pageCount={table.getPageCount()}
					onPageChange={(idx) => table.setPageIndex(idx)}
				/>
			</div>

			<FilterDrawer
				open={isFilterOpen}
				onClose={() => setIsFilterOpen(false)}
				filters={filters}
				filterState={draftFilter}
				onChange={setDraftFilter}
				onReset={() =>
					setDraftFilter({
						search: "",
						selects: {},
						dateRanges: {},
						numberRanges: {},
						checkboxGroups: {},
					})
				}
				onApply={() => {
					setFilterState((prev) => ({ ...draftFilter, search: prev.search }));
					setIsFilterOpen(false);
					// Reset to first page after applying new filters
					table.setPageIndex(0);
				}}
			/>
		</div>
	);
}

function TableToolbar({
	filters,
	filterState,
	onChange,
}: {
	filters: FilterConfig;
	filterState: InternalFilterState;
	onChange: (next: InternalFilterState) => void;
}) {
	return (
		<div className="mb-3 flex flex-wrap items-end gap-3">
			{filters.map((cfg, idx) => {
				if (cfg.type === "search") {
					return (
						<div key={`search-${idx}`} className="flex flex-col gap-1">
							<label className="text-xs text-muted-foreground">Search</label>
							<input
								type="text"
								placeholder={cfg.placeholder ?? "Search…"}
								className="h-9 w-[240px] rounded border border-border bg-background px-3"
								value={filterState.search}
								onChange={(e) => onChange({ ...filterState, search: e.target.value })}
							/>
						</div>
					);
				}
				if (cfg.type === "select") {
					const value = filterState.selects[cfg.columnId] ?? "__all__";
					return (
						<div key={`select-${cfg.columnId}`} className="flex flex-col gap-1">
							<label className="text-xs text-muted-foreground">{cfg.label ?? cfg.columnId}</label>
							<select
								className="h-9 min-w-[160px] rounded border border-border bg-background px-2"
								value={value}
								onChange={(e) =>
									onChange({
										...filterState,
										selects: { ...filterState.selects, [cfg.columnId]: e.target.value },
									})
								}
							>
								<option value="__all__">All</option>
								{cfg.options.map((opt) => (
									<option key={opt.value} value={opt.value}>
										{opt.label}
									</option>
								))}
							</select>
						</div>
					);
				}
				if (cfg.type === "dateRange") {
					const range = filterState.dateRanges[cfg.columnId] ?? {};
					return (
						<div key={`date-${cfg.columnId}`} className="flex flex-col gap-1">
							<label className="text-xs text-muted-foreground">{cfg.label ?? `${cfg.columnId} range`}</label>
							<div className="flex items-center gap-2">
								<input
									type="date"
									className="h-9 rounded border border-border bg-background px-2"
									value={range.from ?? ""}
									onChange={(e) =>
										onChange({
											...filterState,
											dateRanges: { ...filterState.dateRanges, [cfg.columnId]: { ...range, from: e.target.value } },
										})
									}
								/>
								<span className="text-xs text-muted-foreground">to</span>
								<input
									type="date"
									className="h-9 rounded border border-border bg-background px-2"
									value={range.to ?? ""}
									onChange={(e) =>
										onChange({
											...filterState,
											dateRanges: { ...filterState.dateRanges, [cfg.columnId]: { ...range, to: e.target.value } },
										})
									}
								/>
							</div>
						</div>
					);
				}
				if (cfg.type === "numberRange") {
					const range = filterState.numberRanges[cfg.columnId] ?? {};
					return (
						<div key={`num-${cfg.columnId}`} className="flex flex-col gap-1">
							<label className="text-xs text-muted-foreground">{cfg.label ?? `${cfg.columnId} range`}</label>
							<div className="flex items-center gap-2">
								<input
									type="number"
									inputMode="numeric"
									className="h-9 w-24 rounded border border-border bg-background px-2"
									placeholder="Min"
									value={range.min ?? ""}
									onChange={(e) =>
										onChange({
											...filterState,
											numberRanges: { ...filterState.numberRanges, [cfg.columnId]: { ...range, min: e.target.value } },
										})
									}
								/>
								<span className="text-xs text-muted-foreground">to</span>
								<input
									type="number"
									inputMode="numeric"
									className="h-9 w-24 rounded border border-border bg-background px-2"
									placeholder="Max"
									value={range.max ?? ""}
									onChange={(e) =>
										onChange({
											...filterState,
											numberRanges: { ...filterState.numberRanges, [cfg.columnId]: { ...range, max: e.target.value } },
										})
									}
								/>
							</div>
						</div>
					);
				}
				return null;
			})}
		</div>
	);
}

function FilterDrawer(props: {
	open: boolean;
	onClose: () => void;
	filters: FilterConfig;
	filterState: InternalFilterState;
	onChange: (next: InternalFilterState) => void;
	onReset: () => void;
	onApply: () => void;
}) {
	const { open, onClose, filters, filterState, onChange, onReset, onApply } = props;
	return (
		<Fragment>
			{open ? <div style={{ position: "fixed", inset: 0, zIndex: 40, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }} onClick={onClose} aria-hidden="true" /> : null}
			<div
				style={{ visibility: open ? "visible" : "hidden", position: "fixed", right: 0, top: 0, zIndex: 50, height: "100%", width: 340, transform: open ? "translateX(0)" : "translateX(100%)", borderLeft: "1px solid var(--border-subtle)", background: "rgba(13,17,23,0.98)", backdropFilter: "blur(24px)", boxShadow: open ? "-20px 0 60px rgba(0,0,0,0.5)" : "none", transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.3s" }}
				role="dialog"
				aria-modal="true"
			>
				<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border-subtle)", padding: "16px 20px" }}>
					<h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>Filter Records</h3>
					<button className="btn-ghost" style={{ width: 32, height: 32, padding: 0, borderRadius: 8 }} onClick={onClose} aria-label="Close filters">✕</button>
				</div>
				<div style={{ display: "flex", flexDirection: "column", gap: 16, overflowY: "auto", padding: "20px", height: "calc(100% - 112px)" }}>
					{filters.map((cfg, idx) => {
						if (cfg.type === "search") return null;
						return <FilterField key={`${cfg.type}-${idx}`} cfg={cfg} filterState={filterState} onChange={onChange} />;
					})}
				</div>
				<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid var(--border-subtle)", padding: "16px 20px" }}>
					<button className="btn-ghost" style={{ height: 38, padding: "0 16px", fontSize: "0.85rem" }} onClick={onReset}>Reset</button>
					<button className="btn-primary" style={{ height: 38, padding: "0 20px", fontSize: "0.85rem" }} onClick={onApply}>Apply</button>
				</div>
			</div>
		</Fragment>
	);
}

function FilterField({
	cfg,
	filterState,
	onChange,
}: {
	cfg: FilterConfig[number];
	filterState: InternalFilterState;
	onChange: (next: InternalFilterState) => void;
}) {
	if (cfg.type === "select") {
		const value = filterState.selects[cfg.columnId] ?? "__all__";
		const options = cfg.options.map((o) => ({ label: o.label, value: o.value }));
		const selected = options.find((o) => o.value === value) ?? null;
		return (
			<div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
				<label className="form-label" style={{ marginBottom: 0 }}>{cfg.label ?? cfg.columnId}</label>
				<div style={{ minWidth: 200 }}>
					<Select
						options={options}
						value={selected}
						placeholder="All"
						isClearable
						onChange={(opt) =>
							onChange({
								...filterState,
								selects: { ...filterState.selects, [cfg.columnId]: opt ? String(opt.value) : "__all__" },
							})
						}
						styles={{
							control: (base) => ({
								...base,
								minHeight: "36px",
								borderColor: "var(--border-light)",
								backgroundColor: "white",
								color: "var(--text-primary)",
								fontSize: "0.875rem",
								boxShadow: "none",
							}),
							menu: (base) => ({ ...base, zIndex: 50, fontSize: "0.875rem" }),
							option: (base, state) => ({
								...base,
								backgroundColor: state.isSelected ? "var(--primary)" : state.isFocused ? "var(--primary-50)" : "white",
								color: state.isSelected ? "white" : "var(--text-primary)",
							}),
						}}
					/>
				</div>
			</div>
		);
	}
	if (cfg.type === "checkboxGroup") {
		const group = filterState.checkboxGroups[cfg.columnId] ?? {};
		return (
			<div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
				<label className="form-label" style={{ marginBottom: 0 }}>{cfg.label ?? cfg.columnId}</label>
				<div className="space-y-2">
					{cfg.options.map((opt) => {
						const checked = Boolean(group[opt.value]);
						return (
							<label key={opt.value} className="flex items-center gap-2 text-sm">
								<input
									type="checkbox"
									checked={checked}
									onChange={(e) => {
										onChange({
											...filterState,
											checkboxGroups: {
												...filterState.checkboxGroups,
												[cfg.columnId]: { ...group, [opt.value]: e.target.checked },
											},
										});
									}}
								/>
								<span>{opt.label}</span>
							</label>
						);
					})}
				</div>
			</div>
		);
	}
	if (cfg.type === "dateRange") {
		const range = filterState.dateRanges[cfg.columnId] ?? {};
		return (
			<div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
				<label className="form-label" style={{ marginBottom: 0 }}>{cfg.label ?? `${cfg.columnId} range`}</label>
				<div className="flex items-center gap-2">
					<DatePicker
						selected={range.from ? new Date(range.from) : null}
						onChange={(date) =>
							onChange({
								...filterState,
								dateRanges: {
									...filterState.dateRanges,
									[cfg.columnId]: { ...range, from: date ? new Date(date).toISOString().slice(0, 10) : undefined },
								},
							})
						}
						className="form-input"
						placeholderText="Start date"
						dateFormat="yyyy-MM-dd"
						isClearable
					/>
					<span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>to</span>
					<DatePicker
						selected={range.to ? new Date(range.to) : null}
						onChange={(date) =>
							onChange({
								...filterState,
								dateRanges: {
									...filterState.dateRanges,
									[cfg.columnId]: { ...range, to: date ? new Date(date).toISOString().slice(0, 10) : undefined },
								},
							})
						}
						className="form-input"
						placeholderText="End date"
						dateFormat="yyyy-MM-dd"
						isClearable
					/>
				</div>
			</div>
		);
	}
	if (cfg.type === "numberRange") {
		const range = filterState.numberRanges[cfg.columnId] ?? {};
		return (
			<div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
				<label className="form-label" style={{ marginBottom: 0 }}>{cfg.label ?? `${cfg.columnId} range`}</label>
				<div className="flex items-center gap-2">
					<input
						type="number"
						inputMode="numeric"
						className="form-input"
						style={{ width: 110 }}
						placeholder="Min"
						value={range.min ?? ""}
						onChange={(e) =>
							onChange({
								...filterState,
								numberRanges: { ...filterState.numberRanges, [cfg.columnId]: { ...range, min: e.target.value } },
							})
						}
					/>
					<span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>to</span>
					<input
						type="number"
						inputMode="numeric"
						className="form-input"
						style={{ width: 110 }}
						placeholder="Max"
						value={range.max ?? ""}
						onChange={(e) =>
							onChange({
								...filterState,
								numberRanges: { ...filterState.numberRanges, [cfg.columnId]: { ...range, max: e.target.value } },
							})
						}
					/>
				</div>
			</div>
		);
	}
	return null;
}

function PaginationSummary({ tableTotal, pageIndex, pageSize }: { tableTotal: number; pageIndex: number; pageSize: number }) {
	const start = tableTotal === 0 ? 0 : pageIndex * pageSize + 1;
	const end = Math.min(tableTotal, (pageIndex + 1) * pageSize);
	return (
		<div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
			Showing {start}–{end} of {tableTotal}
		</div>
	);
}

function NumberedPagination({
	pageIndex,
	pageCount,
	onPageChange,
}: {
	pageIndex: number;
	pageCount: number;
	onPageChange: (idx: number) => void;
}) {
	const pages = useMemo(() => {
		const total = pageCount || 1;
		const current = pageIndex + 1;
		const visible: Array<number | "ellipsis"> = [];
		const push = (n: number | "ellipsis") => visible.push(n);
		const addRange = (start: number, end: number) => {
			for (let i = start; i <= end; i++) push(i);
		};
		if (total <= 7) {
			addRange(1, total);
		} else {
			addRange(1, 2);
			if (current > 4) push("ellipsis");
			const start = Math.max(3, current - 1);
			const end = Math.min(total - 2, current + 1);
			addRange(start, end);
			if (current < total - 3) push("ellipsis");
			addRange(total - 1, total);
		}
		return visible;
	}, [pageIndex, pageCount]);

	const toIndex = (pageNum: number) => pageNum - 1;
	const canPrev = pageIndex > 0;
	const canNext = pageIndex < (pageCount || 1) - 1;

	const btnBase: React.CSSProperties = { height: 30, minWidth: 30, padding: "0 8px", borderRadius: 7, border: "1px solid var(--border-subtle)", background: "rgba(255,255,255,0.03)", color: "var(--text-secondary)", fontSize: "0.78rem", fontWeight: 500, cursor: "pointer", transition: "all 0.15s ease", display: "inline-flex", alignItems: "center", justifyContent: "center" };
	const btnActive: React.CSSProperties = { ...btnBase, background: "rgba(99,102,241,0.25)", border: "1px solid rgba(99,102,241,0.4)", color: "#a5b4fc", fontWeight: 700 };
	const btnDisabled: React.CSSProperties = { ...btnBase, opacity: 0.3, cursor: "not-allowed" };
	return (
		<div style={{ display: "flex", alignItems: "center", gap: 5 }}>
			<button style={canPrev ? btnBase : btnDisabled} onClick={() => onPageChange(0)} disabled={!canPrev} aria-label="First page">{"«"}</button>
			<button style={canPrev ? btnBase : btnDisabled} onClick={() => onPageChange(pageIndex - 1)} disabled={!canPrev} aria-label="Previous page">{"‹"}</button>
			{pages.map((p, idx) =>
				p === "ellipsis" ? (
					<span key={`e-${idx}`} style={{ color: "var(--text-muted)", padding: "0 4px", fontSize: "0.78rem" }}>…</span>
				) : (
					<button key={p} style={pageIndex === toIndex(p) ? btnActive : btnBase} onClick={() => onPageChange(toIndex(p))} aria-current={pageIndex === toIndex(p) ? "page" : undefined}>{p}</button>
				)
			)}
			<button style={canNext ? btnBase : btnDisabled} onClick={() => onPageChange(pageIndex + 1)} disabled={!canNext} aria-label="Next page">{"›"}</button>
			<button style={canNext ? btnBase : btnDisabled} onClick={() => onPageChange((pageCount || 1) - 1)} disabled={!canNext} aria-label="Last page">{"»"}</button>
		</div>
	);
}


