import { Surface } from '@/components/ui/surface';
import { useColorScheme } from 'react-native';
import { View } from 'react-native';
import { Svg, Polyline } from 'react-native-svg';

const DEFAULT = [10, 30, 20, 40, 0];

export default function SmallGraph({ sampleData = DEFAULT }: { sampleData?: number[] }) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const width = 120;
  const height = 40;
  const max = Math.max(...sampleData);
  const min = Math.min(...sampleData);

  const points = sampleData
    .map((val, idx) => {
      const x = (idx / (sampleData.length - 1)) * width;
      const y = height - ((val - min) / (max - min)) * height;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <View className="p-3 w-fit">
      <Svg height={height} width={width}>
        <Polyline
          points={points}
          fill="none"
          stroke={isDark ? "#60a5fa" : "#2563eb"}
          strokeWidth="2"
        />
      </Svg>
    </View>
  );
}
