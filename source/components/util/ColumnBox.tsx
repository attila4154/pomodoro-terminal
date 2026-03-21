import React from 'react';
import {Box} from 'ink';

export function ColumnBox({children}: {children: React.ReactNode}) {
	return <Box flexDirection="column">{children}</Box>;
}
