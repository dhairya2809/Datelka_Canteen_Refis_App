import Fonts from '@src/assets/fonts';
import Text from '@src/components/atoms/Text';
import { localiseString } from '@src/locales';
import AppColors from '@src/styles/colors';
import Spacing from '@src/styles/spacing';
import { FontSize } from '@src/styles/typography';
import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modal';

interface ModalListingProps {
    listingData: any;
    isVisible: boolean;
    onClose: any;
    onPressItem: any;
}

const ModalListing = (props: ModalListingProps) => {

    const renderListItem = ({ item }: any) => {
        return (
            <TouchableOpacity onPress={() => { props.onPressItem(item) }}>
                <Text text={item.name} textstyle={styles.title} />
            </TouchableOpacity>
        );
    };

    const EmptyList = () => {
        return (
            <Text
                text={localiseString("newReservation.noDataAvailable")}
                textstyle={styles.title} />
        );
    };

    return (
        <Modal
            isVisible={props.isVisible}
            onBackdropPress={props.onClose}
            style={styles.modalContainer}>
            <View style={styles.modalContent}>
                <FlatList
                    data={props.listingData}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={renderListItem}
                    ListEmptyComponent={<EmptyList />} />
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalContainer: {
        justifyContent: 'flex-end',
        margin: 0,
    },
    modalContent: {
        backgroundColor: AppColors.WHITE,
        padding: Spacing.SCALE_24,
        borderTopLeftRadius: Spacing.SCALE_20,
        borderTopRightRadius: Spacing.SCALE_20,
    },
    title: {
        fontSize: FontSize._18,
        fontWeight: '600',
        marginBottom: 8,
        fontFamily: Fonts.normal,
        textAlign: 'left',
        margin: 10
    },
});

export default ModalListing;
