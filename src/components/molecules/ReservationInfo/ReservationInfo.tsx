import * as React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Spacing from '@styles/spacing';
import images from '@src/assets/images';
import { scaleSize } from '@src/styles/mixins';
import AppColors from '@src/styles/colors';
import Text from '@src/components/atoms/Text';
import { FontSize, LineHeight } from '@src/styles/typography';
import ReactNativeModal from 'react-native-modal';
import Fonts from '@src/assets/fonts';
import Button from '@src/components/atoms/Button';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { localiseString } from '@src/locales';

function ReservationInfo({ showView, close }: any) {

    const data = useSelector((event: any) => event.state?.reservationData);
    const icon = data?.dish?.image  ?{uri: data?.dish?.image} : images.defaultDish;

    return (
        <ReactNativeModal
            isVisible={showView}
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
                 text={`${localiseString(moment(data?.date).format('dddd').toLowerCase())}\n${moment(data?.date).format('D')} ${localiseString(moment(data?.date).format('MMMM').toLowerCase())} ${moment(data?.date).format('YYYY')}`}

                    // text={moment(data?.date).format("dddd,") + "\n" + moment(data?.date).format("MMMM D, YYYY")}
                    textAlign={"left"}
                    fontSize={FontSize._24}
                    primaryColor
                    lineHeight={LineHeight._36} />

                {data?.type === "info" && <View style={styles.listItem}>
                    <Image
                        source={icon}
                        style={styles.dishImage} />
                    <View style={{ marginStart: Spacing.SCALE_10 }}>
                        <Text text={data.canteen} textstyle={styles.listItemText} />
                        <Text text={data.meal} textstyle={styles.listItemText} />
                        <Text text={data.dish?.name} textstyle={styles.listItemText} />
                    </View>
                </View>}

                {data?.type === "closed" && <Text
                    text={localiseString("newReservation.closedDay")}
                    textstyle={styles.errorText} />}

                <Button title={localiseString("general.ok")} buttonStyle={styles.buttonStyle} onPress={() => { close(); }} />

            </View>
        </ReactNativeModal>
    );
}

export default ReservationInfo;

const styles = StyleSheet.create({
    modalContainer: {
        justifyContent: 'center',
    },
    modalContent: {
        backgroundColor: AppColors.WHITE_OPACITY_9,
        padding: Spacing.SCALE_24,
        borderRadius: Spacing.SCALE_20,
    },
    cancelStyle: {
        height: scaleSize(32),
        width: scaleSize(32),
        alignSelf: 'flex-end',
    },
    buttonStyle: {
        width: "40%",
        alignSelf: "center",
        marginTop: "80%",
        marginBottom: scaleSize(30)
    },
    dishImage: {
        height: scaleSize(80),
        width: scaleSize(80),
    },
    listItemText: {
        fontFamily: Fonts.bold,
        fontSize: FontSize._14,
        textAlign: "left",
        color: AppColors.THEME,
        lineHeight: 28
    },
    listItem: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: Spacing.SCALE_20
    },
    errorText: {
        fontFamily: Fonts.light,
        color: AppColors.THEME,
        lineHeight: 28,
        fontSize: FontSize._20,
        textAlign: "center", 
        position: "absolute", 
        top: "50%", 
        bottom: 0, 
        left: 0, 
        right: 0,
        fontWeight: "300"
    },
});
