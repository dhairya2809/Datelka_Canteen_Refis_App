
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect } from 'react';
import { Image, Keyboard, Platform, StyleSheet, View } from 'react-native';
import { scaleSize } from '@src/styles/mixins';
import { FontSize, LineHeight } from '@src/styles/typography';
import images from '@src/assets/images';
import { localiseString } from '@src/locales';
import Spacing from '@src/styles/spacing';
import Text from '@atoms/Text';

const BottomBrandingLabel = () => {

    const [keyboardVisible, setKeyboardVisible] = React.useState(false);

    useEffect(() => {
        Keyboard.addListener('keyboardDidShow', () => {
            console.log('Keyboard is shown');
            setKeyboardVisible(true);
        });

        Keyboard.addListener('keyboardDidHide', () => {
            console.log('Keyboard is hidden');
            setKeyboardVisible(false);
        });
    }, []);

    if (keyboardVisible) {
        return null;
    }
    return (
        <View style={styles.bottomView} testID={"brandingLabel"}>
            <Image source={images.datelka_logo} style={styles.logoStyle} />
            <Text
                text={localiseString('companyLogin.copyright')}
                fontSize={FontSize._10}
                lineHeight={LineHeight._16}
                primaryColor
                textstyle={{ marginTop: Spacing.SCALE_4, fontWeight: '200' }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    bottomView: {
        alignItems: 'center',
        position: "absolute",
        bottom: Spacing.SCALE_2,
        // bottom:-3,
        alignSelf: "center",
        marginBottom:Platform.OS === "android" ? 0 : Spacing.SCALE_16 
    },
    logoStyle: {
        height: scaleSize(32),
        width: scaleSize(85),
        // borderWidth:10
    },
});

BottomBrandingLabel.propTypes = {};

export default BottomBrandingLabel;
