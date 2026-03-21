import { useCallback } from "react";
import { useFileConfigContext } from "../context/FileConfigContext.js";
import { Timer } from "../components/setup/TimerSetup.js";


export function getDefaultTimers(): Timer[] {
	return [
		[50, 10],
		[25, 5],
	];
}


export function useTimers() {
	const {config, setConfig} = useFileConfigContext();
	const timers = config.timers;


	const addTimer = useCallback((timer: Timer) => {
		setConfig(prev => ({...prev, timers: [...prev.timers, timer]}));
	}, []);

	const deleteTimer = useCallback((timer: Timer) => {
		setConfig(prev => ({
			...prev,
			timers: prev.timers.filter(
				t => !(t[0] === timer[0] && t[1] === timer[1]),
			),
		}));
	}, []);

	return {
		timers,
		addTimer,
		deleteTimer,
	}
}
