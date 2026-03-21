import {useEffect, useRef} from 'react';
import * as terminal from '../../util/terminal.js';
import {useFeatureConfigContext} from '../../context/FeaturesContext.js';

export function useAppleMusicMode({
	isRunning,
	isFocus,
}: {
	isRunning: boolean;
	isFocus: boolean;
}) {
	const isAppleMusicPlaying = useRef(false);
	const {isFeatureEnabled} = useFeatureConfigContext();

	useEffect(() => {
		// checking specifically with function so that we don't toggle music when toggling in the settings
		const shouldBePlaying =
			isFeatureEnabled('apple_music') && isRunning && isFocus;

		const timeout = setTimeout(async () => {
			if (shouldBePlaying && !isAppleMusicPlaying.current) {
				await terminal.appleMusic.on();
				isAppleMusicPlaying.current = true;
			} else if (!shouldBePlaying && isAppleMusicPlaying.current) {
				await terminal.appleMusic.off();
				isAppleMusicPlaying.current = false;
			}
		}, 0);

		return () => clearTimeout(timeout);
	}, [isRunning, isFocus]);

	useEffect(() => {
		return () => {
			terminal.appleMusic.off();
		};
	}, []);
}
