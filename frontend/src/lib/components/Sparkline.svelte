<script lang="ts">
	interface Props {
		data: number[];
		positive?: boolean;
		height?: number;
	}

	let { data, positive = true, height = 40 }: Props = $props();

	// Calculate the SVG path
	const getPath = $derived.by(() => {
		if (data.length < 2) return '';

		const min = Math.min(...data);
		const max = Math.max(...data);
		const range = max - min || 1;

		const width = 100;
		const padding = 2;
		const chartHeight = height - padding * 2;

		const points = data.map((value, index) => {
			const x = (index / (data.length - 1)) * width;
			const y = padding + chartHeight - ((value - min) / range) * chartHeight;
			return `${x},${y}`;
		});

		return `M${points.join(' L')}`;
	});

	const gradientId = $derived(`gradient-${Math.random().toString(36).substr(2, 9)}`);
</script>

<svg
	width="100%"
	{height}
	viewBox="0 0 100 {height}"
	preserveAspectRatio="none"
	class="overflow-visible"
>
	<defs>
		<linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
			<stop offset="0%" stop-color={positive ? '#00E676' : '#FF4444'} stop-opacity="0.3" />
			<stop offset="100%" stop-color={positive ? '#00E676' : '#FF4444'} stop-opacity="0" />
		</linearGradient>
	</defs>

	<!-- Area fill -->
	<path d="{getPath} L100,{height} L0,{height} Z" fill="url(#{gradientId})" />

	<!-- Line -->
	<path
		d={getPath}
		fill="none"
		stroke={positive ? '#00E676' : '#FF4444'}
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
</svg>
