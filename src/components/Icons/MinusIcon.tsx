import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

export function MinusIcon(props: SvgProps) {
  return (
    <Svg width={props.width || 24} height={props.height || 24} viewBox="0 0 24 24" fill="none" {...props}>
      <Path d="M19.5 12H4.5" stroke={props.stroke || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
  );
}