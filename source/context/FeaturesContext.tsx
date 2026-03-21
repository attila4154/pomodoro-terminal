import React, {createContext, useContext, useState} from 'react';

const DEFAULT_FEATURES_CONFIG = {
	focus_mode: false,
};

type featureType = keyof typeof DEFAULT_FEATURES_CONFIG;

// todo: make it persistent
function useTempFeatureConfig() {
	const [featureConfig, setFeatureConfig] = useState(DEFAULT_FEATURES_CONFIG);

	function isFeatureEnabled(feature: featureType) {
		return featureConfig[feature];
	}

	async function enableFeature(feature: featureType) {
		setFeatureConfig(prev => ({...prev, [feature]: true}));
	}

	async function disableFeature(feature: featureType) {
		setFeatureConfig(prev => ({...prev, [feature]: false}));
	}

	return {
		isFeatureEnabled,
		enableFeature,
		disableFeature,
	};
}

type FeatureConfigContextType = {
	isFeatureEnabled: (feature: featureType) => boolean;
	enableFeature: (feature: featureType) => Promise<void>;
	disableFeature: (feature: featureType) => Promise<void>;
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
