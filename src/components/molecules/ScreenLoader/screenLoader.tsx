/* eslint-disable @typescript-eslint/ban-types */
import React from 'react';
import {StyleSheet, View} from 'react-native';
import Text from '@atoms/Text';
import ActivityIndicator from '@atoms/ActivityIndicator';
import AppColors from '@styles/colors';
import { Spacing } from '@src/styles';

interface ScreenLoaderRequiredProps {
  showLoader: boolean;
}

// Optional props
interface ScreenLoaderOptionalProps {
  message?: string;
  onLoaderTimeout?: Function;
  shouldBlurOnLoading?: boolean;
}

// Combine required and optional props to build the full prop interface
interface ScreenLoaderProps
  extends ScreenLoaderRequiredProps,
    ScreenLoaderOptionalProps {}

// Use the optional prop interface to define the default props
const defaultProps: ScreenLoaderProps = {
  showLoader: false,
  shouldBlurOnLoading: true,
};

const ScreenLoader: React.FC<ScreenLoaderProps> = props => {
  const {showLoader, message, shouldBlurOnLoading} = props;

  return (
    <>
      {showLoader && (
        <View
          style={[
            styles.container,
            !shouldBlurOnLoading && styles.containerWhite,
          ]}>
          <View style={styles.loaderView}>
            <ActivityIndicator color={AppColors.WHITE} />
          </View>
          {Boolean(message) && (
            <Text
              textstyle={{ marginTop: 16 }}
              secondary
              fontWeight={'bold'}
              fontSize={16}
              color={AppColors.BLACK}>
              {message}
            </Text>
          )}
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: AppColors.WHITE_OPACITY_4,
    bottom: 0,
    flex: 1,
    justifyContent: 'center',
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  containerWhite: {
    backgroundColor: AppColors.WHITE_OPACITY_4,
  },
  blurView: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  loaderView: {
    padding: Spacing.default.SCALE_20, 
    borderRadius: 100,
    backgroundColor: AppColors.THEME
  }
});
ScreenLoader.defaultProps = defaultProps;

export default ScreenLoader;
