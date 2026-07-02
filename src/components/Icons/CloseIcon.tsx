import React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

export function CloseIcon(props: SvgProps) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
      <Path 
        d="M19 5L5 19" 
        stroke={props.stroke || "currentColor"} 
        strokeWidth={1.5} 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <Path 
        d="M19 19L5 5" 
        stroke={props.stroke || "currentColor"} 
        strokeWidth={1.5} 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </Svg>
  );
}