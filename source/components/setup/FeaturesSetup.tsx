import React, {useContext, useEffect, useState} from 'react';
import {Box, Text} from 'ink';
import {
	featureType,
	useFeatureConfigContext,
} from '../../context/FeaturesContext.js';
import {KeyPressActionContext} from '../../context/KeyPressActionContext.js';
import {ColumnBox} from '../util/ColumnBox.js';
import {COLORS} from '../../config/colors.js';

export function FeaturesSetup({
	isFocused,
	setPrevFocus,
}: {
	isFocused: boolean;
	setPrevFocus: () => void;
}) {
	const [currentSelected] = useState(0);

	const {featureConfig} = useFeatureConfigContext();
	const {register, unregister} = useContext(KeyPressActionContext);

	useEffect(() => {
		function handlePrevSelection() {
			setPrevFocus();
		}

		register({
			key: ['upArrow', 'k', ['ctrl', 'p']],
			description: 'prev',
			enabled: isFocused,
			visible: isFocused,
			order: 2,
			action: handlePrevSelection,
		});

		return () => {
			unregister({description: 'prev'});
		};
	}, [isFocused]);

	if (!isFocused) {
		return (
			<ColumnBox>
				<Text dimColor>Features</Text>
				{Object.entries(featureConfig).map(([feature, toggled]) => (
					<Text dimColor>
						[{toggled ? 'X' : ' '}] {feature}
					</Text>
				))}
			</ColumnBox>
		);
	}

	return (
		<Box flexDirection="column">
			<Text bold>Features</Text>
			{Object.entries(featureConfig).map(([feature, toggled], ind) => (
				<FeatureToggle
					// @ts-ignore
					feature={feature}
					toggled={toggled}
					selected={currentSelected === ind}
				/>
			))}
		</Box>
	);
}

function FeatureToggle({
	feature,
	toggled,
	selected,
}: {
	feature: featureType;
	toggled: boolean;
	selected: boolean;
}) {
	const {register, unregister} = useContext(KeyPressActionContext);
	const {toggleFeature} = useFeatureConfigContext();

	useEffect(() => {
		register({
			key: ' ',
			description: 'toggle',
			enabled: selected,
			visible: selected,
			order: 3,
			action: () => toggleFeature(feature),
		});

		return () => unregister({description: 'toggle'});
	}, [selected]);

	return (
		<Text color={selected ? COLORS.SELECTED : undefined}>
			[{toggled ? 'X' : ' '}] {feature}
		</Text>
	);
}
