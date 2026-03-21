import fs from 'node:fs';
import React, {createContext, useContext, useEffect, useState} from 'react';
import {featureType, getDefaultFeatureConfig} from './FeaturesContext.js';

export type Config = {
	features: Record<featureType, boolean>;
};

export type FileConfigContextType = {
	config: Config;
	setConfig: React.Dispatch<React.SetStateAction<Config>>;
};

const FileConfigContext = createContext({} as FileConfigContextType);

export const useFileConfigContext = () => useContext(FileConfigContext);

export function FileConfigContextProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const [config, setConfig] = useState<Config>(readConfig);

	useEffect(() => {
		dumpConfig();
	}, [config]);

	return (
		<FileConfigContext.Provider value={{config, setConfig}}>
			{children}
		</FileConfigContext.Provider>
	);

	function readConfig() {
		// todo: incorrect structure error handling
		try {
			const data = fs.readFileSync('config.json', 'utf8');
			return JSON.parse(data);
		} catch (e) {
			return {features: getDefaultFeatureConfig()};
		}
	}

	function dumpConfig() {
		const data = JSON.stringify(config);
		fs.writeFile('config.json', data, () => {});
	}
}
