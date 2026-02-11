import * as React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Spacing from '@styles/spacing';
import images from '@src/assets/images';
import { scaleSize } from '@src/styles/mixins';
import AppColors from '@src/styles/colors';
import ReactNativeModal from 'react-native-modal';
import DateTimePicker from "react-native-ui-datepicker";
import Fonts from '@src/assets/fonts';
import Helpers from '@src/utils/Helpers';

function Calendar({ showView, close, onPress }: any) {

    const [currentDate, setSelectedDate] = React.useState(new Date());

    const onSelectDate = (date: any) => {
        setSelectedDate(date.date?.toString())
        onPress(date);
    };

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

                <DateTimePicker
                    mode="single"
                    date={currentDate}
                    onChange={onSelectDate}
                    maxDate={Helpers.getLastDay()}
                    selectedItemColor={AppColors.THEME}
                    selectedTextStyle={{ fontFamily: Fonts.bold, color: AppColors.WHITE }}
                    calendarTextStyle={{ fontFamily: Fonts.regular, color: AppColors.BLACK }}
                    locale="pt"
                />
            </View>
        </ReactNativeModal>
    );
}

export default Calendar;

const styles = StyleSheet.create({
    modalContainer: {
        justifyContent: 'center',
    },
    modalContent: {
        backgroundColor: AppColors.WHITE_OPACITY_9,
        padding: Spacing.SCALE_24,
        borderRadius: Spacing.SCALE_20,
        marginTop: "20%"
    },
    cancelStyle: {
        height: scaleSize(32),
        width: scaleSize(32),
        alignSelf: 'flex-end',
        marginBottom: Spacing.SCALE_20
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
