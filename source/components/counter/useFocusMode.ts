import {useEffect, useRef} from 'react';
import * as terminal from '../../util/terminal.js';
import {useFeatureConfigContext} from '../../context/FeaturesContext.js';

export function useFocusMode({
	isRunning,
	isFocus,
}: {
	isRunning: boolean;
	isFocus: boolean;
}) {
	const isFocusModeRef = useRef(false);
	const {featureConfig} = useFeatureConfigContext();

	useEffect(() => {
		const shouldBeFocusMode =
			featureConfig['focus_mode'] && isRunning && isFocus;

		const timeout = setTimeout(async () => {
			if (shouldBeFocusMode && !isFocusModeRef.current) {
				if (await terminal.runEnableFocusShortcut()) {
					isFocusModeRef.current = true;
				}
			} else if (!shouldBeFocusMode && isFocusModeRef.current) {
				if (await terminal.runDisableFocusShortcut()) {
					isFocusModeRef.current = false;
				}
			}
		}, 0);

		return () => clearTimeout(timeout);
	}, [isRunning, isFocus, featureConfig]);

	useEffect(() => {
		return () => {
			terminal.runDisableFocusShortcut()
		};
	}, []);
}
