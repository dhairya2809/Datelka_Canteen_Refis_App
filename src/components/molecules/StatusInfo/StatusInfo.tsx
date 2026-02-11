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
import { localiseString } from '@src/locales';
import moment from 'moment';


function StatusInfo({ showView, close }: any) {

    const data = useSelector((event: any) => event.state?.modalData);
    console.log("dataaaaa",data);
    const localizedDay = localiseString(moment(data?.reservation?.date).format("dddd").toLowerCase());
    const localizedMonth = localiseString(moment(data?.reservation?.date).format("MMMM").toLowerCase());
    
    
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
                <Image source={data?.status === "success" ? images.check : images.closeRed} style={styles.logoStyle} />

                <Text
                    text={data?.title}
                    fontSize={FontSize._26}
                    lineHeight={LineHeight._40}
                    color={AppColors.THEME_TEXT}
                    weight={'700'}
                    textstyle={styles.titleStyle} />

                {data?.reservation !== null && <View>
                    <Text text={`${localizedDay}, ${moment(data?.reservation?.date).format("D")} ${localizedMonth}`} textstyle={styles.listItemText} />

                    {/* <Text text={localiseString(moment(data?.reservation?.date).format("dddd, D  MMMM")).toLowerCase()} /> */}
                    {/* <Text text={data?.reservation?.date} textstyle={styles.listItemText} /> */}
                    <Text text={data?.reservation?.canteen} textstyle={styles.listItemText} />
                    <Text text={data?.reservation?.meal} textstyle={styles.listItemText} />
                    <Text text={data?.reservation?.dish} textstyle={styles.listItemText} />
                </View>}
                {data?.subTitle && <Text text={data?.reservation?.date} textstyle={styles.listItemText} />}
                <Button title={localiseString("general.ok")} buttonStyle={styles.buttonStyle} onPress={() => { close(); }} />

            </View>
        </ReactNativeModal>
    );
}

export default StatusInfo;

const styles = StyleSheet.create({
    modalContainer: {
        justifyContent: 'center',
    },
    modalContent: {
        backgroundColor: AppColors.WHITE_OPACITY_9,
        padding: Spacing.SCALE_24,
        borderRadius: Spacing.SCALE_20,
    },
    logoStyle: {
        height: scaleSize(116),
        width: scaleSize(116),
        alignSelf: 'center',
        top: scaleSize(30),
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
    listItemText: {
        fontFamily: Fonts.normal,
        textAlign: "center",
        color: AppColors.THEME,
        fontWeight: "300",
        lineHeight: Spacing.SCALE_26
    },
    buttonStyle: {
        width: "40%",
        alignSelf: "center",
        marginTop: scaleSize(40),
        marginBottom: scaleSize(30)
    }
});
