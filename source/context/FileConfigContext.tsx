import fs from 'node:fs';
import React, {createContext, useContext, useEffect, useState} from 'react';
import {Timer} from '../components/setup/TimerSetup.js';
import { getDefaultTimers } from '../hooks/useTimers.js';
import { featureType, getDefaultFeatureConfig } from '../hooks/useFeatures.js';

export type Config = {
	features: Record<featureType, boolean>;
	timers: Timer[];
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
		// todo: add new features when they are added
		try {
			const data = fs.readFileSync('config.json', 'utf8');
			return JSON.parse(data) as Config;
		} catch (e) {
			return {features: getDefaultFeatureConfig(), timers: getDefaultTimers()};
		}
	}

	function dumpConfig() {
		const data = JSON.stringify(config);
		fs.writeFile('config.json', data, () => {});
	}
}
