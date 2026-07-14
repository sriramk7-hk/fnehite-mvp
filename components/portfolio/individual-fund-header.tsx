import { Image as UIImage } from '@/components/ui/image';
import { Badge, BadgeText } from '@/components/ui/badge';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { StyleSheet } from 'react-native';

type IndividualFundHeaderProps = {
	fund: {
		name: string;
		amcLogo: string;
		riskLevel?: string;
		category?: string;
	},
	titleSize?: number,
	variant?: 'default' | 'compact'
}

const IndividualFundHeader = ({ fund, titleSize = 14, variant = 'default' }: IndividualFundHeaderProps) => {

	if (variant === 'compact') {
		return (
			<Text style={styles.compactSubtitle} numberOfLines={2}>
				{fund?.name}
			</Text>
		);
	}

	return (
		<HStack space="md">
			<VStack className="w-[15%]">
				<UIImage source={fund.amcLogo} style={styles.logo} resizeMode="contain" />
			</VStack>
			<VStack className="w-[85%]" space="sm">
				<Text style={[styles.title, { fontSize: titleSize }]}>{fund.name}</Text>
				<HStack space="md">
					<Badge size="md" variant="solid" className="rounded border">
						<BadgeText>Equity</BadgeText>
					</Badge>
					<Badge size="md" variant="solid" className="rounded border">
						<BadgeText>Very High Rish</BadgeText>
					</Badge>
				</HStack>
			</VStack>
		</HStack>
	)
}

export { IndividualFundHeader }

const styles = StyleSheet.create({
	logo: {
		width: 52,
		height: 52,
		borderRadius: 24,
		backgroundColor: '#F8F9FB',
	},
	title: {
		fontWeight: 700,
		color: '#222',
	},
	compactSubtitle: {
		fontSize: 13,
		color: '#64748b',
		fontWeight: '400',
	},
})