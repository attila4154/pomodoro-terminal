import { useFileConfigContext } from "../context/FileConfigContext.js";

export const FEATURES = ['focus_mode', 'apple_music'] as const;

export type featureType = (typeof FEATURES)[number];

export function getDefaultFeatureConfig() {
	return Object.fromEntries(
		FEATURES.map(feature => [feature, false]),
	) as Record<featureType, boolean>;
}

export function useFeatures() {
	const {config, setConfig} = useFileConfigContext();

	function isFeatureEnabled(feature: featureType) {
		return config.features[feature];
	}

	function toggleFeature(feature: featureType) {
		setConfig(prev => ({
			...prev,
			features: {
				...prev.features,
				[feature]: !prev.features[feature],
			},
		}));
	}

	return {
		featureConfig: config.features,
		isFeatureEnabled,
		toggleFeature,
	};
}

