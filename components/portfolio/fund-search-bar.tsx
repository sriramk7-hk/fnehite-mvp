import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Search, X } from 'lucide-react-native';

type FundSearchBarProps = {
	value: string;
	onChange: (value: string) => void;
	placeholder?: string;
};

export function FundSearchBar({ value, onChange, placeholder = 'Search funds' }: FundSearchBarProps) {
	return (
		<View style={styles.wrap}>
			<View style={styles.field}>
				<Search size={16} color="#94a3b8" />
				<TextInput
					value={value}
					onChangeText={onChange}
					placeholder={placeholder}
					placeholderTextColor="#94a3b8"
					style={styles.input}
					autoCorrect={false}
					autoCapitalize="none"
					returnKeyType="search"
				/>
				{value.length > 0 ? (
					<Pressable onPress={() => onChange('')} hitSlop={8} style={styles.clearBtn}>
						<X size={14} color="#64748b" />
					</Pressable>
				) : null}
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	wrap: {
		paddingHorizontal: 16,
		paddingBottom: 12,
	},
	field: {
		flexDirection: 'row',
		alignItems: 'center',
		height: 44,
		borderRadius: 22,
		borderWidth: 1,
		borderColor: '#e2e8f0',
		backgroundColor: '#ffffff',
		paddingHorizontal: 14,
		gap: 10,
	} as any,
	input: {
		flex: 1,
		fontSize: 14,
		color: '#0f172a',
		padding: 0,
	},
	clearBtn: {
		width: 22,
		height: 22,
		borderRadius: 11,
		backgroundColor: '#f1f5f9',
		alignItems: 'center',
		justifyContent: 'center',
	},
});
