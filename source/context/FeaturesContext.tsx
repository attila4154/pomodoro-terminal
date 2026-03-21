import React, {createContext, useContext, useState} from 'react';

export const FEATURES = ['focus_mode'] as const;

export type featureType = (typeof FEATURES)[number];

function getDefaultConfig() {
	return Object.fromEntries(
		FEATURES.map(feature => [feature, false]),
	) as Record<featureType, boolean>;
}

// todo: make it persistent
function useTempFeatureConfig() {
	const [featureConfig, setFeatureConfig] = useState(getDefaultConfig);

	function isFeatureEnabled(feature: featureType) {
		return featureConfig[feature];
	}

	async function toggleFeature(feature: featureType) {
		setFeatureConfig(prev => ({...prev, [feature]: !prev[feature]}));
	}

	return {
		featureConfig,
		isFeatureEnabled,
		toggleFeature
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
	const config = useTempFeatureConfig();

	return (
		<FeatureConfigContext.Provider value={{...config}}>
			{children}
		</FeatureConfigContext.Provider>
	);
}
