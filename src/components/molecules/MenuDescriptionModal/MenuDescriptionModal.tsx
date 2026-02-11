import * as React from 'react';
import { Image, StyleSheet, TouchableOpacity, View, FlatList } from 'react-native';
import Spacing from '@styles/spacing';
import images from '@src/assets/images';
import { scaleSize } from '@src/styles/mixins';
import AppColors from '@src/styles/colors';
import Text from '@src/components/atoms/Text';
import { FontSize, LineHeight } from '@src/styles/typography';
import ReactNativeModal from 'react-native-modal';
import { localiseString } from '@src/locales';

interface MenuDescriptionProps {
    showView: boolean;
    close: () => void;
    selectedDishes: any[];
}

const MenuDescriptionModal: React.FC<MenuDescriptionProps> = ({ showView, close, selectedDishes }) => {

    const renderItem = ({ item }: { item: any }) => (
        <View style={styles.itemContainer}>
            <Text textstyle={styles.dishName}>{item.dishName}</Text>
            <Text textstyle={styles.menuDescription}>{item.menuDescription ? item.menuDescription : localiseString("newReservation.notAvailable")}</Text>
        </View>
    );

    return (
        <ReactNativeModal
            isVisible={showView}
            onBackdropPress={close}
            backdropColor={AppColors.TRANSPARENT}
            style={styles.modalContainer}>
            <View style={styles.modalContent}>
                <TouchableOpacity onPress={close}>
                    <Image
                        source={images.cancel}
                        style={styles.cancelStyle}
                        resizeMode={'contain'}
                    />
                </TouchableOpacity>
                <View style={styles.menuListContainer}>
                    <Text
                        text={localiseString("newReservation.MenuList")}
                        textAlign="center"
                        fontSize={FontSize._24}
                        primaryColor
                        lineHeight={LineHeight._36}
                    />
                </View>

                <FlatList
                    data={selectedDishes}
                    renderItem={renderItem}
                    keyExtractor={(item, index) => index.toString()}
                />
            </View>
        </ReactNativeModal>
    );
}

export default MenuDescriptionModal;

const styles = StyleSheet.create({
    modalContainer: {
        justifyContent: 'center',
    },
    modalContent: {
        backgroundColor: AppColors.WHITE,
        padding: Spacing.SCALE_24,
        borderRadius: Spacing.SCALE_20,
        maxHeight: "80%"
    },
    cancelStyle: {
        height: scaleSize(32),
        width: scaleSize(32),
        alignSelf: 'flex-end',
    },
    buttonStyle: {
        width: "40%",
        alignSelf: "center",
        marginTop: Spacing.SCALE_24,
        marginBottom: Spacing.SCALE_16,
    },
    menuListContainer: {
        alignItems: 'center',
        marginBottom: Spacing.SCALE_16,
    },
    itemContainer: {
        borderRadius: Spacing.SCALE_8,
        padding: Spacing.SCALE_10,
    },
    dishName: {
        fontSize: FontSize._18,
        marginBottom: Spacing.SCALE_4,
        color: AppColors.THEME,
        textAlign: "left",
        fontWeight: "800"
    },
    menuDescription: {
        fontSize: FontSize._16,
        color: AppColors.THEME,
        textAlign: "left"
    },
    notAvailableText: {
        fontSize: FontSize._16,
        color: AppColors.THEME,
    },
});
