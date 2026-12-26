import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  View,
  type ImageResizeMode,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { AppColors, AppIconSizes } from '../theme/AppTheme';

export interface AppImageProps {
  readonly uri?: string | null;
  readonly localSource?: ImageSourcePropType;
  readonly resizeMode?: ImageResizeMode;
  readonly borderRadius?: number;
  readonly showShimmerOnLoad?: boolean;
  readonly fallbackIcon?: string;
  readonly accessibilityLabel?: string;
  readonly accessible?: boolean;
  readonly testID?: string;
  readonly style?: StyleProp<ViewStyle>;
}

export function AppImage({
  uri,
  localSource,
  resizeMode = 'cover',
  borderRadius = 0,
  showShimmerOnLoad = true,
  fallbackIcon = 'image-outline',
  accessibilityLabel,
  accessible = Boolean(accessibilityLabel),
  testID,
  style,
}: AppImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(Boolean(uri));

  const source: ImageSourcePropType | null =
    localSource ?? (uri && uri.trim().length > 0 ? { uri } : null);

  const showFallback = !source || hasError;

  return (
    <View
      testID={testID}
      accessible={accessible}
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.container,
        { borderRadius },
        showShimmerOnLoad && isLoading && styles.loadingBackground,
        style,
      ]}
    >
      {showFallback ? (
        <View style={styles.fallback}>
          <Ionicons
            name={fallbackIcon}
            size={AppIconSizes.lg}
            color={AppColors.textDisabled}
          />
        </View>
      ) : (
        <Image
          source={source}
          resizeMode={resizeMode}
          onLoadEnd={() => setIsLoading(false)}
          onError={() => {
            setHasError(true);
            setIsLoading(false);
          }}
          style={[styles.image, { borderRadius }]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: AppColors.surfaceSubtle,
  },
  loadingBackground: {
    backgroundColor: AppColors.shimmerBase,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: AppColors.surfaceSubtle,
  },
});
