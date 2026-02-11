import * as React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Spacing from '@styles/spacing';
import images from '@src/assets/images';
import { scaleSize } from '@src/styles/mixins';
import AppColors from '@src/styles/colors';
import Text from '@src/components/atoms/Text';
import { FontSize, LineHeight } from '@src/styles/typography';
import ReactNativeModal from 'react-native-modal';
import Button from '@src/components/atoms/Button';
import { useSelector } from 'react-redux';
import { localiseString } from '@src/locales';

function BookingAction({ close, onPress }: any) {

    const data = useSelector((event: any) => event.state?.bookingData);
    
    return (
        <ReactNativeModal
            isVisible={data?.showView}
            onBackdropPress={() => {
                close();
            }}
            backdropColor={AppColors.TRANSPARENT}
            style={styles.modalContainer}>
            <View style={styles.modalContent}>
                <TouchableOpacity
                    onPress={() => {
                        close();
                    }}>
                    <Image
                        source={images.cancel}
                        style={styles.cancelStyle}
                        resizeMode={'contain'}
                    />
                </TouchableOpacity>
                <Text
                    text={data?.type === "delete" ? localiseString("report.bookingDelete") : localiseString("report.bookingRestore")}
                    fontSize={FontSize._24}
                    lineHeight={LineHeight._36}
                    color={AppColors.THEME_TEXT}
                    weight={'700'}
                    textstyle={styles.titleStyle} />

                <View style={styles.flexRow}>
                    <Button
                        title={localiseString("report.yes")}
                        buttonStyle={[styles.buttonStyle, { backgroundColor: AppColors.GREEN_SUCCESS }]}
                        onPress={() => { onPress(data.type); }} />
                    <Button
                        title={localiseString("report.no")}
                        buttonStyle={[styles.buttonStyle, { backgroundColor: AppColors.RED }]}
                        onPress={() => { close(); }} />
                </View>
            </View>
        </ReactNativeModal>
    );
}

export default BookingAction;

const styles = StyleSheet.create({
    modalContainer: {
        justifyContent: 'center',
    },
    modalContent: {
        backgroundColor: AppColors.WHITE_OPACITY_9,
        padding: Spacing.SCALE_24,
        borderRadius: Spacing.SCALE_20,
        marginTop: "30%"
    },
    cancelStyle: {
        height: scaleSize(32),
        width: scaleSize(32),
        alignSelf: 'flex-end',
    },
    titleStyle: {
        marginTop: scaleSize(40),
        marginBottom: scaleSize(20)
    },
    buttonStyle: {
        height: scaleSize(55),
        width: "45%",
        alignSelf: "center",
        marginTop: scaleSize(40),
        marginBottom: scaleSize(30)
    },
    flexRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        alignItems: "center",
        marginTop: Spacing.SCALE_30
    }
});
