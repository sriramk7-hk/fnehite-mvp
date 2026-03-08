

import React from 'react';
import { View, StyleSheet, type ViewStyle } from 'react-native';
import { Text } from "@/components/ui/text"

interface SectionBoxProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  style?: ViewStyle;
}

const SectionBox: React.FC<SectionBoxProps> = ({ children, title = "Header", className = "", style = {} }) => {

	return (
		<View style={[styles.sectionBox, style]} className={className}>
			<View style={styles.sectionLabelBox}><Text style={styles.sectionLabel}>{title}</Text></View>
			{children}
		</View>
	)
}

export { SectionBox }

const styles = StyleSheet.create({
	sectionBox: {
		backgroundColor: '#f8fafc',
		borderRadius: 12,
		padding: 12,
		marginVertical: 8,
	},
	sectionLabelBox: {
		position: 'absolute',
		top: -16,
		left: 16,
		backgroundColor: '#f8fafc',
		borderRadius: 12,
		paddingHorizontal: 12,
		paddingVertical: 2,
		zIndex: 2,
	},
	sectionLabel: {
		fontSize: 13,
		color: '#888',
		fontWeight: '600',
	},
})