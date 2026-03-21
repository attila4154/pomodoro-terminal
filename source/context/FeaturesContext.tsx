import React, {createContext, useContext} from 'react';
import {useFileConfigContext} from './FileConfigContext.js';

export const FEATURES = ['focus_mode'] as const;

export type featureType = (typeof FEATURES)[number];

export function getDefaultFeatureConfig() {
	return Object.fromEntries(
		FEATURES.map(feature => [feature, false]),
	) as Record<featureType, boolean>;
}

function useFeatureConfig() {
	const {config, setConfig} = useFileConfigContext();

	function isFeatureEnabled(feature: featureType) {
		return config.features[feature];
	}

	async function toggleFeature(feature: featureType) {
		setConfig(prev => ({
			...prev,
			features: {
				...prev?.features,
				[feature]: !prev?.features[feature],
			},
		}));
	}

	return {
		featureConfig: config.features,
		isFeatureEnabled,
		toggleFeature,
	};
}

type FeatureConfigContextType = {
	featureConfig: Record<featureType, boolean>;
	isFeatureEnabled: (feature: featureType) => boolean;
	toggleFeature: (feature: featureType) => Promise<void>;
};

const FeatureConfigContext = createContext({} as FeatureConfigContextType);

export function useFeatureConfigContext() {
	return useContext(FeatureConfigContext);
}

export function FeatureConfigContextProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const config = useFeatureConfig();

	return (
		<FeatureConfigContext.Provider value={{...config}}>
			{children}
		</FeatureConfigContext.Provider>
	);
}
