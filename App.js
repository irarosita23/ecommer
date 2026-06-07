// App.js - Little Irana V15 (Final: Settings Screen Functional)

import React, { useState, useContext, useEffect } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    StatusBar,
    Image,
    Alert,
    ScrollView,
    TextInput,
    Switch, // <<< Tambahan untuk tombol toggle notifikasi
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// =========================================================================
// 1. ASSETS & DATA
// =========================================================================
const GentleWashImg = require('./assets/gantle_wash.jpeg');
const HairLotionImg = require('./assets/MoellNourishHair.png');
const RashCreamImg = require('./assets/diaper_rash.jpeg');
const BabyOilImg = require('./assets/Essential_Baby_Oil.jpeg');
const FaceCreamImg = require('./assets/face_cream.jpg');
const SunscreenImg = require('./assets/sunscreen.jpeg');
const SoothingBalmImg = require('./assets/everyday.webp');
const WipesImg = require('./assets/wipes.jpeg');

const PRIMARY_COLOR = '#C67E7C'; 
const BACKGROUND_COLOR = '#FDFBFB';
const TEXT_COLOR = '#4A3B3B'; 

const PRODUCTS = [
    { id: "p1", name: "Gentle Wash", price: 75000, desc: "Sabun mandi lembut dengan pH seimbang.", size: "200ml", image: GentleWashImg },
    { id: "p2", name: "Nourishing Hair Lotion", price: 85000, desc: "Melembapkan tanpa residu.", size: "150ml", image: HairLotionImg },
    { id: "p3", name: "Diaper Rash Cream", price: 65000, desc: "Mencegah ruam popok dengan Zinc Oxide.", size: "50g", image: RashCreamImg },
    { id: "p4", name: "Essential Baby Oil", price: 45000, desc: "Minyak pijat dengan formula ringan.", size: "100ml", image: BabyOilImg },
    { id: "p5", name: "Face Cream", price: 90000, desc: "Krim wajah harian non-comedogenic.", size: "30g", image: FaceCreamImg },
    { id: "p6", name: "Sunscreen SPF 50", price: 95000, desc: "Perlindungan maksimal dari sinar UV.", size: "50ml", image: SunscreenImg },
    { id: "p7", name: "Multi-Purpose Balm", price: 80000, desc: "Balsem serbaguna untuk kulit.", size: "25g", image: SoothingBalmImg },
    { id: "p9", name: "Gentle Wet Wipes", price: 30000, desc: "Tisu basah ekstra lembut.", size: "50 sheets", image: WipesImg },
];

const CartContext = React.createContext(null);
const UserContext = React.createContext(null); 

// =========================================================================
// 2. SETTINGS SCREEN (BARU & BERFUNGSI)
// =========================================================================
function SettingsScreen({ navigation }) {
    const { logout, userName } = useContext(UserContext); 
    
    // State untuk Switch Notifikasi
    const [isNotifEnabled, setIsNotifEnabled] = useState(true);
    const toggleSwitch = () => setIsNotifEnabled(previousState => !previousState);

    const handleLogout = () => {
        Alert.alert("Konfirmasi", "Apakah Anda yakin ingin keluar?", [
            { text: "Batal", style: "cancel" },
            { text: "Ya, Keluar", style: "destructive", onPress: () => { logout(); } },
        ]);
    };

    const handleChangePassword = () => {
        Alert.alert("Ubah Kata Sandi", "Link reset kata sandi akan dikirim ke email Anda.", [{text: "Kirim"}]);
    };

    const handlePrivacy = () => {
        Alert.alert("Kebijakan Privasi", "Little Irana berkomitmen menjaga data privasi pengguna sesuai standar keamanan.");
    };

    return (
         <SafeAreaView style={styles.page}>
            <View style={styles.headerContainerSimple}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back-circle-outline" size={30} color={PRIMARY_COLOR} />
                </TouchableOpacity>
                <Text style={styles.headerTitleSmall}>Pengaturan</Text>
                <View style={{ width: 30 }} />
            </View>

            <ScrollView contentContainerStyle={{ padding: 15 }}>
                
                {/* Section 1: Akun */}
                <Text style={styles.settingsSectionTitle}>Akun</Text>
                <View style={styles.settingsGroup}>
                    <TouchableOpacity style={styles.settingsItem} onPress={() => navigation.navigate("EditProfile")}>
                        <View style={styles.settingsIconBg}><Ionicons name="person-outline" size={20} color={PRIMARY_COLOR} /></View>
                        <Text style={styles.settingsLabel}>Edit Profil</Text>
                        <Ionicons name="chevron-forward" size={20} color="#ccc" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.settingsItem} onPress={handleChangePassword}>
                        <View style={styles.settingsIconBg}><Ionicons name="lock-closed-outline" size={20} color={PRIMARY_COLOR} /></View>
                        <Text style={styles.settingsLabel}>Ubah Kata Sandi</Text>
                        <Ionicons name="chevron-forward" size={20} color="#ccc" />
                    </TouchableOpacity>
                </View>

                {/* Section 2: Preferensi */}
                <Text style={styles.settingsSectionTitle}>Preferensi</Text>
                <View style={styles.settingsGroup}>
                    <View style={styles.settingsItem}>
                        <View style={styles.settingsIconBg}><Ionicons name="notifications-outline" size={20} color={PRIMARY_COLOR} /></View>
                        <Text style={[styles.settingsLabel, {flex: 1}]}>Notifikasi Push</Text>
                        <Switch
                            trackColor={{ false: "#767577", true: PRIMARY_COLOR }}
                            thumbColor={isNotifEnabled ? "#fff" : "#f4f3f4"}
                            onValueChange={toggleSwitch}
                            value={isNotifEnabled}
                        />
                    </View>
                    <TouchableOpacity style={styles.settingsItem} onPress={() => navigation.navigate("Address")}>
                        <View style={styles.settingsIconBg}><Ionicons name="map-outline" size={20} color={PRIMARY_COLOR} /></View>
                        <Text style={styles.settingsLabel}>Alamat Tersimpan</Text>
                        <Ionicons name="chevron-forward" size={20} color="#ccc" />
                    </TouchableOpacity>
                </View>

                {/* Section 3: Tentang */}
                <Text style={styles.settingsSectionTitle}>Tentang</Text>
                <View style={styles.settingsGroup}>
                    <TouchableOpacity style={styles.settingsItem} onPress={handlePrivacy}>
                        <View style={styles.settingsIconBg}><Ionicons name="shield-checkmark-outline" size={20} color={PRIMARY_COLOR} /></View>
                        <Text style={styles.settingsLabel}>Kebijakan Privasi</Text>
                        <Ionicons name="chevron-forward" size={20} color="#ccc" />
                    </TouchableOpacity>
                    <View style={styles.settingsItem}>
                        <View style={styles.settingsIconBg}><Ionicons name="information-circle-outline" size={20} color={PRIMARY_COLOR} /></View>
                        <Text style={[styles.settingsLabel, {flex: 1}]}>Versi Aplikasi</Text>
                        <Text style={{color: '#999'}}>v1.4.0</Text>
                    </View>
                </View>

                {/* Tombol Logout */}
                <TouchableOpacity style={styles.logoutButtonSettings} onPress={handleLogout}>
                    <Text style={styles.logoutButtonText}>Keluar dari {userName}</Text>
                </TouchableOpacity>

                <Text style={{textAlign: 'center', color: '#ccc', marginTop: 20, fontSize: 12}}>Little Irana © 2026</Text>
            </ScrollView>
         </SafeAreaView>
    )
}

// =========================================================================
// 3. AUTHENTICATION (LOGIN, REGISTER, FORGOT)
// =========================================================================

function AuthScreen({ navigation }) {
    const { login } = useContext(UserContext); 
    const [email, setEmail] = useState('irarosita@example.com'); 
    const [password, setPassword] = useState('123456'); 

    const handleLogin = () => {
        if (email === 'irarosita@example.com' && password === '123456') {
            login(email, 'Ira Rosita'); 
        } else {
            Alert.alert("Gagal Login", "Email atau kata sandi salah.");
        }
    };

    return (
        <SafeAreaView style={styles.authPage}>
            <ScrollView contentContainerStyle={styles.authContent}>
                <StatusBar barStyle="dark-content" backgroundColor="#fff" />
                <View style={styles.authHeader}>
                    <Ionicons name="lock-closed-outline" size={50} color={PRIMARY_COLOR} />
                    <Text style={styles.authHeaderTitle}>Selamat Datang Kembali</Text>
                    <Text style={styles.authHeaderSubtitle}>Masuk untuk melanjutkan belanja Anda.</Text>
                </View>
                <Text style={styles.inputLabelAuth}>Email</Text>
                <TextInput style={styles.authInput} placeholder="Masukkan email Anda" keyboardType="email-address" value={email} onChangeText={setEmail} autoCapitalize="none" />
                <Text style={styles.inputLabelAuth}>Kata Sandi</Text>
                <TextInput style={styles.authInput} placeholder="Masukkan kata sandi" secureTextEntry value={password} onChangeText={setPassword} />
                <TouchableOpacity style={styles.loginButton} onPress={handleLogin}><Text style={styles.loginButtonText}>Masuk</Text></TouchableOpacity>
                <TouchableOpacity style={styles.forgotPassword} onPress={() => navigation.navigate("ForgotPassword")}><Text style={styles.forgotPasswordText}>Lupa Kata Sandi?</Text></TouchableOpacity>
                <View style={styles.registerPrompt}><Text style={styles.registerText}>Belum punya akun?</Text><TouchableOpacity onPress={() => navigation.navigate("Register")}><Text style={styles.registerLink}>Daftar Sekarang</Text></TouchableOpacity></View>
            </ScrollView>
        </SafeAreaView>
    );
}

function RegisterScreen({ navigation }) {
    const { login } = useContext(UserContext);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const handleRegister = () => {
        if (!name || !email || !password) { Alert.alert("Error", "Mohon isi semua data."); return; }
        Alert.alert("Berhasil", `Selamat datang, ${name}!`, [{ text: "Mulai Belanja", onPress: () => login(email, name) }]);
    };
    return (
        <SafeAreaView style={styles.authPage}>
            <View style={styles.headerContainerSimple}><TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={24} color={PRIMARY_COLOR} /></TouchableOpacity><Text style={styles.headerTitleSmall}>Buat Akun Baru</Text><View style={{width: 24}}/></View>
            <ScrollView contentContainerStyle={{padding: 25}}>
                <Text style={styles.inputLabelAuth}>Nama Lengkap</Text><TextInput style={styles.authInput} placeholder="Nama Lengkap Anda" value={name} onChangeText={setName} />
                <Text style={styles.inputLabelAuth}>Email</Text><TextInput style={styles.authInput} placeholder="Alamat Email" keyboardType="email-address" value={email} onChangeText={setEmail} autoCapitalize="none" />
                <Text style={styles.inputLabelAuth}>Buat Kata Sandi</Text><TextInput style={styles.authInput} placeholder="Minimal 6 karakter" secureTextEntry value={password} onChangeText={setPassword} />
                <TouchableOpacity style={styles.loginButton} onPress={handleRegister}><Text style={styles.loginButtonText}>Daftar</Text></TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

function ForgotPasswordScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const handleReset = () => {
        if (!email) { Alert.alert("Error", "Mohon masukkan email Anda."); return; }
        Alert.alert("Link Terkirim", `Link pemulihan kata sandi telah dikirim ke ${email}.`, [{ text: "Kembali ke Login", onPress: () => navigation.goBack() }]);
    };
    return (
        <SafeAreaView style={styles.authPage}>
             <View style={styles.headerContainerSimple}><TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={24} color={PRIMARY_COLOR} /></TouchableOpacity><Text style={styles.headerTitleSmall}>Lupa Kata Sandi</Text><View style={{width: 24}}/></View>
            <ScrollView contentContainerStyle={{padding: 25}}>
                <Text style={{color: '#666', marginBottom: 20}}>Masukkan alamat email yang terdaftar. Kami akan mengirimkan tautan untuk mengatur ulang kata sandi Anda.</Text>
                <Text style={styles.inputLabelAuth}>Email</Text><TextInput style={styles.authInput} placeholder="Masukkan email Anda" keyboardType="email-address" value={email} onChangeText={setEmail} autoCapitalize="none" />
                <TouchableOpacity style={styles.loginButton} onPress={handleReset}><Text style={styles.loginButtonText}>Kirim Link Reset</Text></TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

// =========================================================================
// 4. MAIN APP LOGIC & SCREENS
// =========================================================================

function CheckoutScreen({ navigation }) {
    const { cart, setCart } = useContext(CartContext); 
    const { addNewOrder, addresses } = useContext(UserContext); 

    const selectedAddress = addresses.find(addr => addr.isDefault) || addresses[0];
    const shippingFee = 15000;
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const grandTotal = total + shippingFee;
    
    const handleConfirm = () => {
        if (!selectedAddress) {
            Alert.alert("Alamat Kosong", "Mohon tambahkan alamat pengiriman terlebih dahulu.");
            navigation.navigate("Address");
            return;
        }
        const orderId = `INV-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 900) + 100}`;
        const currentDate = new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
        const newOrder = { id: orderId, date: currentDate, status: 'Diproses', total: grandTotal, items: [...cart], shippingFee: shippingFee, shippingAddress: selectedAddress };
        addNewOrder(newOrder);
        setCart([]); 
        navigation.replace('Receipt', { orderDetails: newOrder });
    };

    if (cart.length === 0) {
        return (
            <SafeAreaView style={styles.page}>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Keranjang Anda kosong.</Text><TouchableOpacity onPress={() => navigation.goBack()}><Text style={{ color: PRIMARY_COLOR, marginTop: 10 }}>Kembali ke Keranjang</Text></TouchableOpacity></View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.page}> 
            <View style={styles.headerContainerSimple}><TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back-circle-outline" size={30} color={PRIMARY_COLOR} /></TouchableOpacity><Text style={styles.headerTitleSmall}>Konfirmasi Pesanan</Text><View style={{ width: 30 }} /></View>
            <ScrollView style={styles.containerCheckoutInner} showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom: 20}}>
                <View style={styles.checkoutSection}>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
                        <Text style={styles.checkoutHeaderNoBorder}>Alamat Pengiriman</Text>
                        <TouchableOpacity onPress={() => navigation.navigate("Address")}><Text style={{color: PRIMARY_COLOR, fontWeight: 'bold'}}>Ubah</Text></TouchableOpacity>
                    </View>
                    {selectedAddress ? (
                        <View style={{flexDirection: 'row'}}>
                            <Ionicons name="location-outline" size={24} color={PRIMARY_COLOR} style={{marginTop: 2}} />
                            <View style={{marginLeft: 10, flex: 1}}>
                                <Text style={{fontWeight: '700', color: TEXT_COLOR}}>{selectedAddress.name} ({selectedAddress.label})</Text>
                                <Text style={{fontSize: 13, color: '#666', marginTop: 3}}>{selectedAddress.phone}</Text>
                                <Text style={{fontSize: 13, color: '#666', marginTop: 3, lineHeight: 18}}>{selectedAddress.address}</Text>
                            </View>
                        </View>
                    ) : (
                        <TouchableOpacity style={{padding: 10, alignItems: 'center', borderStyle: 'dashed', borderWidth: 1, borderColor: '#ccc', borderRadius: 8}} onPress={() => navigation.navigate("Address")}><Text style={{color: '#888'}}>+ Tambah Alamat Baru</Text></TouchableOpacity>
                    )}
                </View>
                <View style={styles.checkoutSection}>
                    <Text style={styles.checkoutHeader}>Rincian Pesanan ({cart.length} Produk)</Text>
                    {cart.map((item, index) => (
                        <View key={item.id + index} style={styles.checkoutItem}>
                            <Image source={item.image} style={styles.checkoutItemImage} />
                            <View style={styles.checkoutItemDetails}>
                                <Text style={styles.checkoutItemTitle} numberOfLines={1}>{item.name}</Text>
                                <Text style={styles.checkoutItemSubtitle}>{item.size} x {item.qty}</Text>
                                <Text style={styles.checkoutItemPrice}>Rp {(item.price * item.qty).toLocaleString('id-ID')}</Text>
                            </View>
                        </View>
                    ))}
                </View>
                <View style={styles.checkoutSection}>
                    <Text style={styles.checkoutHeader}>Ringkasan Pembayaran</Text>
                    <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Subtotal:</Text><Text style={styles.summaryValue}>Rp {total.toLocaleString('id-ID')}</Text></View>
                    <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Ongkos Kirim:</Text><Text style={styles.summaryValue}>Rp {shippingFee.toLocaleString('id-ID')}</Text></View>
                    <View style={[styles.summaryRow, { borderTopWidth: 1, borderTopColor: '#eee', marginTop: 10, paddingTop: 10 }]}><Text style={styles.summaryLabelTotal}>Total Bayar:</Text><Text style={styles.summaryValueTotal}>Rp {grandTotal.toLocaleString('id-ID')}</Text></View>
                </View>
                <TouchableOpacity style={styles.confirmButton} activeOpacity={0.9} onPress={handleConfirm}><Text style={styles.confirmButtonText}>Konfirmasi Pesanan</Text></TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

function ProfileScreen({ navigation }) {
    const { userName, userEmail, logout, orders } = useContext(UserContext); 
    const renderOption = ({ item }) => (
        <TouchableOpacity style={styles.profileOption} onPress={item.action}>
            <Ionicons name={item.icon} size={24} color={PRIMARY_COLOR} />
            <Text style={styles.profileOptionText}>{item.title}</Text>
            <Ionicons name="chevron-forward-outline" size={20} color="#ccc" style={{marginLeft: 'auto'}} />
        </TouchableOpacity>
    );
    const handleLogout = () => { Alert.alert("Konfirmasi", "Apakah Anda yakin ingin keluar?", [{ text: "Batal", style: "cancel" }, { text: "Ya, Keluar", style: "destructive", onPress: () => { logout(); Alert.alert("Logout", "Anda berhasil keluar."); } }]); };
    const PROFILE_OPTIONS_NAV = [
        { id: 'edit_profile', title: 'Edit Data Pribadi', icon: 'create-outline', action: () => navigation.navigate("EditProfile") }, 
        { id: 'orders', title: 'Riwayat Pesanan', icon: 'receipt-outline', action: () => navigation.navigate("OrderHistory") },
        { id: 'address', title: 'Alamat Pengiriman', icon: 'location-outline', action: () => navigation.navigate("Address") }, 
        { id: 'settings', title: 'Pengaturan Akun', icon: 'settings-outline', action: () => navigation.navigate("Settings") },
    ];

    return (
        <SafeAreaView style={styles.page}>
             <Text style={[styles.headerTitle, { paddingHorizontal: 0 }]}>👤 Akun Saya</Text>
             <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.profileHeaderBox}>
                    <View style={styles.avatarPlaceholder}><Ionicons name="person" size={50} color="#fff" /></View>
                    <Text style={styles.profileNameLarge}>{userName}</Text>
                    <Text style={styles.profileEmail}>{userEmail}</Text>
                    <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate("EditProfile")}><Ionicons name="create-outline" size={16} color="#fff" /><Text style={styles.editButtonText}>Edit Profil</Text></TouchableOpacity>
                </View>
                <View style={styles.statsContainer}>
                    <TouchableOpacity style={styles.statCard} onPress={() => navigation.navigate("OrderHistory")}> 
                        <Text style={styles.statNumber}>{orders.length}</Text>
                        <Text style={styles.statLabel}>Pesanan Selesai</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.statCard}>
                        <Text style={styles.statNumber}>{orders.length * 10}</Text>
                        <Text style={styles.statLabel}>Poin Reward</Text>
                    </TouchableOpacity>
                </View>
                <Text style={styles.sectionHeadingSmall}>Informasi Akun</Text>
                <View style={styles.profileOptionsContainer}><FlatList data={PROFILE_OPTIONS_NAV} keyExtractor={item => item.id} scrollEnabled={false} renderItem={renderOption} /></View>
                <Text style={styles.sectionHeadingSmall}>Lainnya</Text>
                <View style={styles.profileOptionsContainer}>
                    <TouchableOpacity style={styles.profileOption} onPress={() => Alert.alert("Info", "Versi Aplikasi: 1.4.0")}>
                        <Ionicons name="information-circle-outline" size={24} color={PRIMARY_COLOR} /><Text style={styles.profileOptionText}>Tentang Aplikasi (V 1.4.0)</Text><Ionicons name="chevron-forward-outline" size={20} color="#ccc" style={{marginLeft: 'auto'}} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.profileOption} onPress={handleLogout}>
                        <Ionicons name="log-out-outline" size={24} color="#FF5A7A" /><Text style={[styles.profileOptionText, {color: '#FF5A7A'}]}>Logout</Text>
                    </TouchableOpacity>
                </View>
             </ScrollView>
        </SafeAreaView>
    );
}

function OrderHistoryScreen({ navigation }) {
    const { orders } = useContext(UserContext); 
    const renderOrderItem = ({ item }) => (
        <TouchableOpacity style={styles.orderCard} onPress={() => navigation.navigate('OrderDetail', { order: item })}>
            <View style={styles.orderHeader}><Text style={styles.orderId}>ID: **{item.id}**</Text><Text style={[styles.orderStatus, { color: item.status === 'Selesai' ? '#4CAF50' : PRIMARY_COLOR }]}>{item.status}</Text></View>
            <View style={styles.orderSummary}><Text style={styles.orderDate}>{item.date}</Text><Text style={styles.orderTotal}>Rp {item.total.toLocaleString('id-ID')}</Text></View>
            <Text style={styles.orderItemCount}>Item: {item.items.length}</Text>
        </TouchableOpacity>
    );
    return (
        <SafeAreaView style={styles.page}>
            <View style={styles.headerContainerSimple}><TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back-circle-outline" size={30} color={PRIMARY_COLOR} /></TouchableOpacity><Text style={styles.headerTitleSmall}>Riwayat Pesanan</Text><View style={{ width: 30 }} /></View>
            <FlatList data={orders} keyExtractor={item => item.id} renderItem={renderOrderItem} contentContainerStyle={{ paddingHorizontal: 15 }} ListEmptyComponent={() => <View style={styles.emptyCartBox}><Text>Belum ada pesanan.</Text></View>} />
        </SafeAreaView>
    );
}

function SplashScreen() {
    return (
        <View style={styles.splashContainer}>
            <StatusBar barStyle="light-content" backgroundColor={PRIMARY_COLOR} />
            <Ionicons name="sparkles-outline" size={80} color="#fff" />
            <Text style={styles.splashTitle}>Little Irana</Text>
            <Text style={styles.splashSubtitle}>Perawatan Bayi Pilihan Bunda</Text>
        </View>
    );
}

function HomeScreen({ navigation }) {
    const { addToCart } = useContext(CartContext); 
    const HeroBanner = () => (
        <View style={styles.heroContainer}>
            <Text style={styles.heroTitle}>Aman Sejak Sentuhan Pertama</Text>
            <Text style={styles.heroSubTitle}>Temukan rangkaian perawatan lembut Little Irana.</Text>
        </View>
    );
    const ProductCard = ({ item, navigation }) => {
        const handleQuickAdd = () => {
            addToCart({ ...item, qty: 1 });
            Alert.alert("Ditambahkan", `${item.name} berhasil ditambahkan.`, [{ text: "OK" }]);
        };
        return (
            <TouchableOpacity style={styles.card} activeOpacity={0.9} onPress={() => navigation.navigate("ProductDetail", { item })}>
                <TouchableOpacity style={styles.floatingAddButton} onPress={handleQuickAdd}><Ionicons name="cart-outline" size={20} color={PRIMARY_COLOR} /></TouchableOpacity>
                <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
                <View style={styles.cardTextContainer}>
                    <Text style={styles.cardTitle} numberOfLines={1}>{item.name}</Text>
                    <Text style={styles.cardSize}>{item.size}</Text>
                    <Text style={styles.cardPrice}>Rp {item.price.toLocaleString('id-ID')}</Text>
                </View>
            </TouchableOpacity>
        );
    };
    return (
        <SafeAreaView style={styles.page}>
            <StatusBar barStyle="dark-content" backgroundColor={BACKGROUND_COLOR} />
            <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={[styles.headerTitle, { paddingHorizontal: 0 }]}>✨ LITTLE IRANA</Text>
                <HeroBanner />
                <Text style={styles.sectionHeading}>Produk Pilihan</Text>
                <FlatList data={PRODUCTS} keyExtractor={item => item.id} numColumns={2} scrollEnabled={false} columnWrapperStyle={styles.row} renderItem={({ item }) => <ProductCard item={item} navigation={navigation} />} />
            </ScrollView>
        </SafeAreaView>
    );
}

function ProductDetailScreen({ route, navigation }) {
    const { item } = route.params || {};
    const { addToCart } = useContext(CartContext);
    if (!item) return <SafeAreaView style={styles.page}><Text>Produk tidak ditemukan.</Text></SafeAreaView>;
    const handleAdd = () => {
        addToCart({ ...item, qty: 1 });
        Alert.alert("Ditambahkan", `${item.name} berhasil ditambahkan.`, [{ text: "Lihat Keranjang", onPress: () => { navigation.navigate('MainTabs', { screen: 'Cart' }); } }, { text: "Oke", style: "cancel" }]);
    };
    return (
        <SafeAreaView style={styles.page}>
             <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}><Ionicons name="arrow-back-circle-outline" size={30} color={PRIMARY_COLOR} /></TouchableOpacity>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom: 100}}>
                <Image source={item.image} style={styles.detailImage} resizeMode="cover" />
                <View style={styles.detailBox}><Text style={styles.detailTitle}>{item.name}</Text><Text style={styles.detailSize}>{item.size}</Text><Text style={styles.detailPrice}>Rp {item.price.toLocaleString('id-ID')}</Text></View>
                <View style={[styles.detailBox, {marginTop: 15}]}><Text style={styles.sectionTitle}>Deskripsi Produk</Text><Text style={styles.detailDesc}>{item.desc}</Text></View>
            </ScrollView>
            <View style={styles.bottomBar}><Text style={styles.bottomBarPrice}>Rp {item.price.toLocaleString('id-ID')}</Text><TouchableOpacity style={styles.orderButton} onPress={handleAdd}><Ionicons name="cart-outline" size={20} color="#fff" style={{marginRight: 8}}/><Text style={styles.orderButtonText}>Tambah ke Keranjang</Text></TouchableOpacity></View>
        </SafeAreaView>
    );
}

function CartScreen({ navigation }) { 
    const { cart, setCart } = useContext(CartContext);
    const increase = (id) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i));
    const decrease = (id) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty - 1) } : i));
    const remove = (id) => setCart(prev => prev.filter(i => i.id !== id));
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const renderCartItem = ({ item }) => (
        <View style={styles.cartItem}>
            <Image source={item.image} style={styles.cartItemImage} />
            <View style={styles.cartItemInfo}>
                <Text style={styles.cartItemTitle}>{item.name}</Text>
                <Text style={styles.cartItemPrice}>Rp {item.price.toLocaleString('id-ID')}</Text>
                <View style={styles.cartItemActions}>
                    <TouchableOpacity onPress={() => decrease(item.id)} style={styles.qtyBtn}><Text style={styles.qtyText}>-</Text></TouchableOpacity>
                    <Text style={styles.qtyCount}>{item.qty}</Text>
                    <TouchableOpacity onPress={() => increase(item.id)} style={styles.qtyBtn}><Text style={styles.qtyText}>+</Text></TouchableOpacity>
                    <TouchableOpacity onPress={() => remove(item.id)} style={styles.removeBtn}><Ionicons name="trash-outline" size={18} color="#FF5A7A" /></TouchableOpacity>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.page}>
            <Text style={[styles.headerTitle, { paddingHorizontal: 15 }]}>🧺 Keranjang Belanja</Text>
            {cart.length === 0 ? (
                <View style={styles.emptyCartBox}>
                    <Ionicons name="cart-outline" size={80} color="#ddd" />
                    <Text style={styles.emptyCartText}>Keranjang Anda kosong, yuk belanja!</Text>
                    <TouchableOpacity style={{marginTop: 20}} onPress={() => navigation.navigate('MainTabs', { screen: 'Home' })}><Text style={{color: PRIMARY_COLOR, fontWeight: 'bold'}}>Lanjut Belanja</Text></TouchableOpacity>
                </View>
            ) : (
                <>
                    <FlatList data={cart} keyExtractor={item => item.id} renderItem={renderCartItem} style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 15, paddingBottom: 20 }} />
                    <View style={styles.checkoutBox}>
                        <View style={styles.totalRow}><Text style={styles.totalText}>Total Belanja:</Text><Text style={styles.totalPrice}>Rp {total.toLocaleString('id-ID')}</Text></View>
                        <TouchableOpacity style={styles.checkoutButton} activeOpacity={0.8} onPress={() => navigation.navigate('Checkout')} ><Text style={styles.checkoutButtonText}>Bayar Sekarang</Text></TouchableOpacity>
                    </View>
                </>
            )}
        </SafeAreaView>
    );
}

function EditProfileScreen({ navigation }) {
    const { userName, userEmail, setUserName, setUserEmail } = useContext(UserContext);
    const [nameInput, setNameInput] = useState(userName);
    const [emailInput, setEmailInput] = useState(userEmail);
    const handleSave = () => {
        if (!nameInput || !emailInput) return;
        setUserName(nameInput); setUserEmail(emailInput);
        Alert.alert("Berhasil", "Data tersimpan!"); navigation.goBack();
    };
    return (
        <SafeAreaView style={styles.page}>
            <View style={styles.headerContainerSimple}><TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="close-outline" size={30} color={TEXT_COLOR} /></TouchableOpacity><Text style={styles.headerTitleSmall}>Edit Profil</Text><TouchableOpacity onPress={handleSave}><Text style={styles.saveButtonText}>Simpan</Text></TouchableOpacity></View>
            <ScrollView contentContainerStyle={{ paddingHorizontal: 15 }}>
                <Text style={styles.inputLabel}>Nama Lengkap</Text><TextInput style={styles.authInput} onChangeText={setNameInput} value={nameInput} />
                <Text style={styles.inputLabel}>Email</Text><TextInput style={styles.authInput} onChangeText={setEmailInput} value={emailInput} />
            </ScrollView>
        </SafeAreaView>
    );
}

function OrderDetailScreen({ route, navigation }) {
    const { order } = route.params;
    const renderDetailItem = ({ item }) => (
        <View style={styles.detailItemRow}><Text style={styles.detailItemName}>{item.name}</Text><Text style={styles.detailItemQty}>x{item.qty}</Text><Text style={styles.detailItemPrice}>Rp {item.price.toLocaleString('id-ID')}</Text></View>
    );
    return (
        <SafeAreaView style={styles.page}>
            <View style={styles.headerContainerSimple}><TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back-circle-outline" size={30} color={PRIMARY_COLOR} /></TouchableOpacity><Text style={styles.headerTitleSmall}>Detail Pesanan</Text><View style={{ width: 30 }} /></View>
            <ScrollView contentContainerStyle={{ paddingHorizontal: 15 }}>
                <View style={styles.detailBox}>
                    <Text style={styles.detailHeader}>Informasi Umum</Text>
                    <View style={styles.infoRow}><Text style={styles.infoLabel}>ID:</Text><Text style={styles.infoValue}>{order.id}</Text></View>
                    <View style={styles.infoRow}><Text style={styles.infoLabel}>Status:</Text><Text style={styles.infoValue}>{order.status}</Text></View>
                </View>
                {order.shippingAddress && (
                    <View style={[styles.detailBox, {marginTop: 10}]}>
                        <Text style={styles.detailHeader}>Dikirim ke:</Text>
                        <Text style={{fontWeight:'bold'}}>{order.shippingAddress.name}</Text>
                        <Text>{order.shippingAddress.address}</Text>
                    </View>
                )}
                <View style={[styles.detailBox, {marginTop: 10}]}>
                    <FlatList data={order.items} keyExtractor={(item, i) => item.id + i} renderItem={renderDetailItem} scrollEnabled={false} />
                </View>
                <View style={[styles.detailBox, styles.totalBox]}><Text style={styles.infoLabelTotal}>TOTAL</Text><Text style={styles.infoValueTotal}>Rp {order.total.toLocaleString('id-ID')}</Text></View>
            </ScrollView>
        </SafeAreaView>
    );
}

function AddressScreen({ navigation }) {
    const { addresses, setDefaultAddress } = useContext(UserContext);
    const renderAddressCard = ({ item }) => (
        <TouchableOpacity style={[styles.addressCard, item.isDefault && {borderColor: PRIMARY_COLOR, borderWidth: 2}]} onPress={() => { setDefaultAddress(item.id); navigation.goBack(); }}>
            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start'}}>
                <View style={{flex: 1}}>
                    <View style={styles.addressHeader}><Text style={styles.addressLabel}>{item.label}</Text>{item.isDefault && <Text style={styles.defaultBadge}>Utama</Text>}</View>
                    <Text style={styles.addressName}>{item.name}</Text><Text style={styles.addressText}>{item.phone}</Text><Text style={styles.addressText}>{item.address}</Text>
                </View>
                <TouchableOpacity style={{padding: 10}} onPress={(e) => { e.stopPropagation(); navigation.navigate("EditAddress", { addressData: item }); }}><Ionicons name="create-outline" size={24} color={PRIMARY_COLOR} /></TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
    return (
        <SafeAreaView style={styles.page}>
            <View style={styles.headerContainerSimple}><TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back-circle-outline" size={30} color={PRIMARY_COLOR} /></TouchableOpacity><Text style={styles.headerTitleSmall}>Pilih Alamat</Text><View style={{ width: 30 }} /></View>
            <FlatList data={addresses} keyExtractor={item => item.id} renderItem={renderAddressCard} contentContainerStyle={{ padding: 15 }} />
             <TouchableOpacity style={styles.floatingAddAddressButton} onPress={() => navigation.navigate("AddAddress")}><Ionicons name="add-circle-outline" size={20} color="#fff" style={{marginRight: 8}}/><Text style={styles.confirmButtonText}>Tambah Alamat Baru</Text></TouchableOpacity>
        </SafeAreaView>
    );
}

function EditAddressScreen({ route, navigation }) {
    const { updateAddress } = useContext(UserContext);
    const { addressData } = route.params; 
    const [label, setLabel] = useState(addressData.label);
    const [name, setName] = useState(addressData.name);
    const [phone, setPhone] = useState(addressData.phone);
    const [addrText, setAddrText] = useState(addressData.address);
    const handleSave = () => {
        if (!name || !phone || !addrText) return;
        updateAddress({ ...addressData, label, name, phone, address: addrText });
        Alert.alert("Sukses", "Alamat berhasil diperbarui"); navigation.goBack();
    };
    return (
        <SafeAreaView style={styles.page}>
            <View style={styles.headerContainerSimple}><TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back-circle-outline" size={30} color={PRIMARY_COLOR} /></TouchableOpacity><Text style={styles.headerTitleSmall}>Edit Alamat</Text><TouchableOpacity onPress={handleSave}><Text style={styles.saveButtonText}>Simpan</Text></TouchableOpacity></View>
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                <Text style={styles.inputLabel}>Label</Text><TextInput style={styles.authInput} value={label} onChangeText={setLabel} />
                <Text style={styles.inputLabel}>Penerima</Text><TextInput style={styles.authInput} value={name} onChangeText={setName} />
                <Text style={styles.inputLabel}>Telepon</Text><TextInput style={styles.authInput} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
                <Text style={styles.inputLabel}>Alamat</Text><TextInput style={[styles.authInput, { height: 100, textAlignVertical: 'top' }]} value={addrText} onChangeText={setAddrText} multiline={true} />
            </ScrollView>
        </SafeAreaView>
    );
}

function AddAddressScreen({ navigation }) {
    const { addAddress } = useContext(UserContext);
    const [label, setLabel] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [addrText, setAddrText] = useState('');
    const handleSave = () => {
        if (!name || !phone || !addrText) { Alert.alert("Error", "Isi semua data!"); return; }
        addAddress({ label: label || 'Baru', name, phone, address: addrText });
        Alert.alert("Sukses", "Alamat baru berhasil ditambahkan"); navigation.goBack();
    };
    return (
        <SafeAreaView style={styles.page}>
            <View style={styles.headerContainerSimple}><TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back-circle-outline" size={30} color={PRIMARY_COLOR} /></TouchableOpacity><Text style={styles.headerTitleSmall}>Tambah Alamat</Text><TouchableOpacity onPress={handleSave}><Text style={styles.saveButtonText}>Simpan</Text></TouchableOpacity></View>
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                <Text style={styles.inputLabel}>Label (Misal: Kantor)</Text><TextInput style={styles.authInput} value={label} onChangeText={setLabel} placeholder="Rumah/Kantor" />
                <Text style={styles.inputLabel}>Penerima</Text><TextInput style={styles.authInput} value={name} onChangeText={setName} placeholder="Nama Lengkap" />
                <Text style={styles.inputLabel}>Telepon</Text><TextInput style={styles.authInput} value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="08..." />
                <Text style={styles.inputLabel}>Alamat Lengkap</Text><TextInput style={[styles.authInput, { height: 100, textAlignVertical: 'top' }]} value={addrText} onChangeText={setAddrText} multiline={true} placeholder="Jl..." />
            </ScrollView>
        </SafeAreaView>
    );
}

function ReceiptScreen({ route, navigation }) {
    const { orderDetails } = route.params; 
    const { items, total, shippingAddress, id, date, shippingFee } = orderDetails;
    const productSubtotal = total - shippingFee;
    const renderReceiptItem = ({ item }) => (
        <View style={styles.receiptItemRow}><Text style={styles.receiptItemName}>{item.name}</Text><Text style={styles.receiptItemQty}>x{item.qty}</Text><Text style={styles.receiptItemPrice}>Rp {(item.price * item.qty).toLocaleString('id-ID')}</Text></View>
    );
    return (
        <SafeAreaView style={styles.page}> 
            <View style={styles.headerContainerSimple}><View style={{ width: 30 }} /><Text style={styles.headerTitleSmall}>Struk Pembelian</Text><TouchableOpacity onPress={() => navigation.navigate('MainTabs', { screen: 'Home' })}><Ionicons name="close-outline" size={30} color={TEXT_COLOR} /></TouchableOpacity></View>
            <ScrollView contentContainerStyle={styles.receiptContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.receiptHeader}><Ionicons name="checkmark-circle" size={50} color="#4CAF50" /><Text style={styles.receiptTitle}>Berhasil!</Text><Text style={styles.receiptSubtitle}>#{id}</Text><Text style={styles.receiptSubtitle}>{date}</Text></View>
                {shippingAddress && (<View style={styles.receiptSection}><Text style={styles.receiptSectionHeader}>Dikirim ke:</Text><Text style={{fontWeight: 'bold'}}>{shippingAddress.name}</Text><Text>{shippingAddress.address}</Text></View>)}
                <View style={styles.receiptSection}><Text style={styles.receiptSectionHeader}>Produk</Text><FlatList data={items} keyExtractor={item => item.id} renderItem={renderReceiptItem} scrollEnabled={false} ItemSeparatorComponent={() => <View style={styles.separatorReceipt} />} /></View>
                <View style={styles.receiptSection}><Text style={styles.receiptSectionHeader}>Pembayaran</Text><View style={styles.summaryRow}><Text>Subtotal</Text><Text>Rp {productSubtotal.toLocaleString('id-ID')}</Text></View><View style={styles.summaryRow}><Text>Ongkir</Text><Text>Rp {shippingFee.toLocaleString('id-ID')}</Text></View><View style={[styles.summaryRow, styles.receiptTotalRow]}><Text style={{fontWeight:'bold'}}>TOTAL</Text><Text style={{fontWeight:'bold', color: PRIMARY_COLOR}}>Rp {total.toLocaleString('id-ID')}</Text></View></View>
            </ScrollView>
            <View style={styles.bottomBar}><TouchableOpacity style={styles.orderButton} onPress={() => navigation.navigate('MainTabs', { screen: 'Home' })}><Text style={styles.orderButtonText}>Lanjut Belanja</Text></TouchableOpacity></View>
        </SafeAreaView>
    );
}

const Tab = createBottomTabNavigator();

function MainTabs() {
    // 1. Panggil CartContext untuk mendapatkan data keranjang secara real-time
    const { cart } = useContext(CartContext);

    // 2. Hitung total item di keranjang (menjumlahkan qty dari semua produk)
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

    return (
        <Tab.Navigator 
            initialRouteName="Home" 
            screenOptions={({ route }) => ({ 
                headerShown: false, 
                tabBarActiveTintColor: PRIMARY_COLOR, 
                tabBarInactiveTintColor: '#AAA', 
                tabBarStyle: { height: 60, paddingBottom: 5 }, 
                tabBarLabelStyle: { fontWeight: '600' }, 
                tabBarIcon: ({ color, size }) => { 
                    const icons = { Home: "heart-outline", Cart: "basket-outline", Profile: "person-outline" }; 
                    return <Ionicons name={icons[route.name]} size={size} color={color} />; 
                } 
            })}
        >
            <Tab.Screen 
                name="Home" 
                component={HomeScreen} 
                options={{ title: "Belanja" }} 
            />
            <Tab.Screen 
                name="Cart" 
                component={CartScreen} 
                options={{ 
                    title: "Keranjang",
                    // 3. Logika Badge: Jika totalItems lebih dari 0, tampilkan angkanya. Jika 0, sembunyikan (null).
                    tabBarBadge: totalItems > 0 ? totalItems : null,
                    // Opsional: Styling untuk warna badge agar senada dengan tema aplikasi
                    tabBarBadgeStyle: { backgroundColor: '#FF5A7A', color: '#fff', fontSize: 12 }
                }} 
            />
            <Tab.Screen 
                name="Profile" 
                component={ProfileScreen} 
                options={{ title: "Akun" }} 
            />
        </Tab.Navigator>
    );
}

const Stack = createStackNavigator();

export default function App() {
    const [cart, setCart] = useState([]);
    const [userName, setUserName] = useState(null); 
    const [userEmail, setUserEmail] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [orders, setOrders] = useState([]); 
    const [addresses, setAddresses] = useState([{ id: 'a1', label: 'Rumah Utama', name: 'Ira Rosita', phone: '0812-3456-7890', address: 'Jl. Merdeka No. 12, RT 01/RW 03, Jakarta Pusat', isDefault: true }, { id: 'a2', label: 'Kantor', name: 'Ira Rosita', phone: '0812-9876-5432', address: 'Komp. Ruko Indah Blok C2, Tangerang', isDefault: false }]);

    const setDefaultAddress = (id) => { setAddresses(prev => prev.map(addr => ({ ...addr, isDefault: addr.id === id }))); };
    const updateAddress = (updatedAddr) => { setAddresses(prev => prev.map(addr => addr.id === updatedAddr.id ? updatedAddr : addr)); };
    const addAddress = (newAddr) => { setAddresses(prev => [...prev, { ...newAddr, id: Date.now().toString(), isDefault: false }]); };
    const addToCart = (product) => { setCart(prev => { const exists = prev.find(i => i.id === product.id); if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i); return [...prev, { ...product, qty: 1 }]; }); };
    const login = (email, name) => { setUserName(name); setUserEmail(email); };
    const logout = () => { setUserName(null); setUserEmail(null); };
    const addNewOrder = (newOrder) => { setOrders(prev => [newOrder, ...prev]); };

    useEffect(() => { setTimeout(() => setIsLoading(false), 2000); }, []);
    if (isLoading) return <SplashScreen />;

    return (
        <CartContext.Provider value={{ cart, setCart, addToCart }}>
            <UserContext.Provider value={{ userName, userEmail, setUserName, setUserEmail, login, logout, orders, addNewOrder, addresses, setDefaultAddress, updateAddress, addAddress }}>
                <NavigationContainer>
                    <Stack.Navigator screenOptions={{ headerShown: false }}>
                        {userName === null ? (
                            <>
                                <Stack.Screen name="Auth" component={AuthScreen}/>
                                <Stack.Screen name="Register" component={RegisterScreen}/>
                                <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen}/>
                            </>
                        ) : (
                            <>
                                <Stack.Screen name="MainTabs" component={MainTabs} />
                                <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
                                <Stack.Screen name="EditProfile" component={EditProfileScreen} /> 
                                <Stack.Screen name="OrderHistory" component={OrderHistoryScreen} /> 
                                <Stack.Screen name="OrderDetail" component={OrderDetailScreen} /> 
                                <Stack.Screen name="Checkout" component={CheckoutScreen} />
                                <Stack.Screen name="Receipt" component={ReceiptScreen} />
                                <Stack.Screen name="Address" component={AddressScreen} />
                                <Stack.Screen name="EditAddress" component={EditAddressScreen} />
                                <Stack.Screen name="AddAddress" component={AddAddressScreen} />
                                <Stack.Screen name="Settings" component={SettingsScreen} />
                            </>
                        )}
                    </Stack.Navigator>
                </NavigationContainer>
            </UserContext.Provider>
        </CartContext.Provider>
    );
}

const styles = StyleSheet.create({
    page: { flex: 1, backgroundColor: BACKGROUND_COLOR, paddingHorizontal: 15 },
    headerTitle: { fontSize: 30, fontWeight: "900", color: TEXT_COLOR, marginTop: 15, marginBottom: 10 },
    headerTitleSmall: { fontSize: 20, fontWeight: "700", color: TEXT_COLOR },
    headerContainerSimple: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, marginBottom: 10, justifyContent: 'space-between', backgroundColor: '#fff', paddingHorizontal: 15, marginHorizontal: -15, elevation: 1 },
    saveButtonText: { color: PRIMARY_COLOR, fontSize: 16, fontWeight: '700' },
    sectionHeading: { fontSize: 20, fontWeight: "800", color: TEXT_COLOR, marginTop: 15, marginBottom: 10 },
    sectionHeadingSmall: { fontSize: 16, fontWeight: "700", color: TEXT_COLOR, marginTop: 20, marginBottom: 5, marginLeft: 5 }, 
    splashContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: PRIMARY_COLOR },
    splashTitle: { fontSize: 36, fontWeight: 'bold', color: '#fff', marginTop: 15, letterSpacing: 1 },
    splashSubtitle: { fontSize: 16, color: '#fff', opacity: 0.8, marginTop: 5 },
    
    // Auth Styles (Original V9 Restored)
    authPage: { flex: 1, backgroundColor: '#fff' },
    authContent: { paddingHorizontal: 25, paddingVertical: 50 },
    authHeader: { alignItems: 'center', marginBottom: 40 },
    authHeaderTitle: { fontSize: 24, fontWeight: '800', color: TEXT_COLOR, marginTop: 15 },
    authHeaderSubtitle: { fontSize: 14, color: '#666', marginTop: 5 },
    inputLabelAuth: { fontSize: 14, fontWeight: '600', color: TEXT_COLOR, marginTop: 15, marginBottom: 5 },
    authInput: { height: 50, backgroundColor: '#f5f5f5', borderRadius: 10, paddingHorizontal: 15, fontSize: 16, color: TEXT_COLOR, borderWidth: 1, borderColor: '#eee' },
    loginButton: { backgroundColor: PRIMARY_COLOR, padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 30, elevation: 3 },
    loginButtonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
    forgotPassword: { marginTop: 20, alignItems: 'center' },
    forgotPasswordText: { color: PRIMARY_COLOR, fontWeight: '600' },
    registerPrompt: { flexDirection: 'row', justifyContent: 'center', marginTop: 30 },
    registerText: { color: '#666' },
    registerLink: { color: PRIMARY_COLOR, fontWeight: '700', marginLeft: 5 },

    // Settings Styles
    settingsSectionTitle: { fontSize: 14, fontWeight: 'bold', color: '#999', marginBottom: 10, marginTop: 20, marginLeft: 5, textTransform: 'uppercase' },
    settingsGroup: { backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 15, paddingVertical: 5, elevation: 1 },
    settingsItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
    settingsIconBg: { width: 30, alignItems: 'center', marginRight: 10 },
    settingsLabel: { fontSize: 16, color: TEXT_COLOR },
    logoutButtonSettings: { marginTop: 30, backgroundColor: '#FFE4E8', padding: 15, borderRadius: 10, alignItems: 'center' },
    logoutButtonText: { color: '#FF5A7A', fontWeight: 'bold', fontSize: 16 },

    // Other Styles
    heroContainer: { backgroundColor: '#fff', padding: 20, borderRadius: 15, marginBottom: 20, borderColor: PRIMARY_COLOR, borderWidth: 1, shadowColor: PRIMARY_COLOR, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1 },
    heroTitle: { fontSize: 22, fontWeight: '800', color: PRIMARY_COLOR, marginBottom: 5 },
    heroSubTitle: { fontSize: 14, color: TEXT_COLOR, marginBottom: 15 },
    row: { justifyContent: 'space-between', marginBottom: 15 },
    card: { width: '48%', backgroundColor: '#fff', borderRadius: 15, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 3 },
    cardImage: { width: '100%', height: 140 },
    cardTextContainer: { padding: 10 },
    cardTitle: { fontSize: 16, fontWeight: '700', color: TEXT_COLOR, marginBottom: 2 },
    cardSize: { fontSize: 12, color: '#999', marginBottom: 5 },
    cardPrice: { fontSize: 17, fontWeight: '800', color: PRIMARY_COLOR },
    floatingAddButton: { position: 'absolute', top: 8, right: 8, zIndex: 10, backgroundColor: '#fff', borderRadius: 20, padding: 5, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2 },
    backButton: { position: 'absolute', top: 30, left: 15, zIndex: 10, backgroundColor: '#fff', borderRadius: 15, padding: 5 },
    detailImage: { width: '100%', height: 350, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
    detailBox: { backgroundColor: '#fff', padding: 20, borderRadius: 15, marginTop: 20, elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05 },
    detailTitle: { fontSize: 26, fontWeight: '900', color: TEXT_COLOR },
    detailSize: { fontSize: 14, color: '#999', marginTop: 5 },
    detailPrice: { fontSize: 24, fontWeight: '800', color: PRIMARY_COLOR, marginTop: 10 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: TEXT_COLOR, marginBottom: 10 },
    detailDesc: { fontSize: 14, color: '#666', lineHeight: 22 },
    bottomBar: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 15, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#eee', position: 'absolute', bottom: 0, width: '100%', elevation: 5 },
    bottomBarPrice: { fontSize: 22, fontWeight: '800', color: TEXT_COLOR, marginRight: 20 },
    orderButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: PRIMARY_COLOR, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10, elevation: 3 },
    orderButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
    emptyCartBox: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 50 },
    emptyCartText: { fontSize: 18, color: TEXT_COLOR, marginTop: 15, fontWeight: '600' },
    cartItem: { flexDirection: 'row', backgroundColor: '#fff', padding: 10, borderRadius: 10, marginBottom: 10, elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05 },
    cartItemImage: { width: 80, height: 80, borderRadius: 8, marginRight: 10 },
    cartItemInfo: { flex: 1, justifyContent: 'space-between' },
    cartItemTitle: { fontSize: 16, fontWeight: '700', color: TEXT_COLOR },
    cartItemPrice: { fontSize: 14, color: PRIMARY_COLOR, fontWeight: '700' },
    cartItemActions: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
    qtyBtn: { borderWidth: 1, borderColor: '#ccc', width: 25, height: 25, justifyContent: 'center', alignItems: 'center', borderRadius: 5 },
    qtyText: { fontSize: 16, color: TEXT_COLOR, fontWeight: 'bold' },
    qtyCount: { marginHorizontal: 10, fontSize: 16, fontWeight: '600' },
    removeBtn: { marginLeft: 'auto' },
    checkoutBox: { padding: 15, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#f0f0f0' },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    totalText: { fontSize: 16, color: TEXT_COLOR, fontWeight: '600' },
    totalPrice: { fontSize: 20, color: PRIMARY_COLOR, fontWeight: '800' },
    checkoutButton: { backgroundColor: PRIMARY_COLOR, padding: 15, borderRadius: 10, alignItems: 'center' },
    checkoutButtonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
    containerCheckoutInner: { backgroundColor: BACKGROUND_COLOR },
    checkoutSection: { backgroundColor: '#fff', padding: 15, marginBottom: 10 },
    checkoutHeader: { fontSize: 18, fontWeight: '700', color: TEXT_COLOR, marginBottom: 10, borderBottomWidth: 1, borderBottomColor: '#eee', paddingBottom: 8 },
    checkoutHeaderNoBorder: { fontSize: 18, fontWeight: '700', color: TEXT_COLOR },
    checkoutItem: { flexDirection: 'row', marginBottom: 10, alignItems: 'center' },
    checkoutItemImage: { width: 60, height: 60, borderRadius: 8, marginRight: 10 },
    checkoutItemDetails: { flex: 1 },
    checkoutItemTitle: { fontSize: 15, fontWeight: '600', color: TEXT_COLOR },
    checkoutItemSubtitle: { fontSize: 13, color: '#999' },
    checkoutItemPrice: { fontSize: 15, fontWeight: '700', color: PRIMARY_COLOR, marginTop: 2 },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
    summaryLabel: { fontSize: 15, color: TEXT_COLOR },
    summaryValue: { fontSize: 15, fontWeight: '600', color: TEXT_COLOR },
    summaryLabelTotal: { fontSize: 17, fontWeight: '700', color: TEXT_COLOR },
    summaryValueTotal: { fontSize: 17, fontWeight: '800', color: PRIMARY_COLOR },
    confirmButton: { backgroundColor: PRIMARY_COLOR, padding: 15, marginHorizontal: 15, borderRadius: 10, alignItems: 'center', marginBottom: 20, marginTop: 10 },
    confirmButtonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
    profileHeaderBox: { alignItems: 'center', padding: 20, backgroundColor: '#fff', borderRadius: 15, marginBottom: 20, elevation: 1 },
    avatarPlaceholder: { width: 90, height: 90, borderRadius: 45, backgroundColor: PRIMARY_COLOR, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
    profileNameLarge: { fontSize: 22, fontWeight: '800', color: TEXT_COLOR },
    profileEmail: { fontSize: 14, color: '#888', marginBottom: 10 },
    editButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: PRIMARY_COLOR, paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20, marginTop: 10 },
    editButtonText: { color: '#fff', fontWeight: '600', marginLeft: 5 },
    statsContainer: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 10 },
    statCard: { alignItems: 'center', backgroundColor: '#fff', padding: 15, borderRadius: 10, width: '45%', elevation: 1 },
    statNumber: { fontSize: 24, fontWeight: '800', color: PRIMARY_COLOR },
    statLabel: { fontSize: 12, color: '#666', marginTop: 5 },
    profileOptionsContainer: { backgroundColor: '#fff', borderRadius: 15, marginBottom: 20, paddingHorizontal: 10, elevation: 1 },
    profileOption: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#f5f5f5' },
    profileOptionText: { fontSize: 16, color: TEXT_COLOR, marginLeft: 15, fontWeight: '600' },
    inputLabel: { fontSize: 14, fontWeight: '600', color: TEXT_COLOR, marginTop: 15, marginBottom: 5 },
    orderCard: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10, elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05 },
    orderHeader: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#f0f0f0', paddingBottom: 5, marginBottom: 8 },
    orderId: { fontSize: 14, fontWeight: '700', color: TEXT_COLOR },
    orderStatus: { fontSize: 14, fontWeight: '700' },
    orderSummary: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 },
    orderDate: { fontSize: 12, color: '#999' },
    orderTotal: { fontSize: 16, fontWeight: '800', color: PRIMARY_COLOR },
    orderItemCount: { fontSize: 12, color: '#666', marginTop: 5 },
    detailHeader: { fontSize: 18, fontWeight: '800', color: TEXT_COLOR, marginBottom: 10, borderBottomWidth: 1, borderBottomColor: PRIMARY_COLOR, paddingBottom: 5 },
    infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 },
    infoLabel: { fontSize: 14, color: '#666' },
    infoValue: { fontSize: 14, fontWeight: '600', color: TEXT_COLOR },
    detailItemRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
    detailItemName: { flex: 2, fontSize: 14, color: TEXT_COLOR },
    detailItemQty: { flex: 0.5, fontSize: 14, color: '#666', textAlign: 'center' },
    detailItemPrice: { flex: 1.5, fontSize: 14, fontWeight: '600', color: PRIMARY_COLOR, textAlign: 'right' },
    separator: { height: 1, backgroundColor: '#f5f5f5', marginVertical: 2 },
    totalBox: { marginTop: 20, padding: 20, backgroundColor: '#fff' },
    infoLabelTotal: { fontSize: 16, fontWeight: '700', color: TEXT_COLOR },
    infoValueTotal: { fontSize: 20, fontWeight: '800', color: PRIMARY_COLOR },
    addressCard: { backgroundColor: '#fff', padding: 15, borderRadius: 8, borderWidth: 1, borderColor: '#f0f0f0', marginBottom: 10, elevation: 1 },
    addressHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 },
    addressLabel: { fontSize: 16, fontWeight: 'bold', color: TEXT_COLOR },
    defaultBadge: { backgroundColor: PRIMARY_COLOR, color: '#fff', fontSize: 10, fontWeight: 'bold', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 15 },
    addressName: { fontSize: 14, fontWeight: '600', color: '#555', marginBottom: 5 },
    addressText: { fontSize: 13, color: '#777', lineHeight: 18, marginBottom: 10 },
    addressActions: { flexDirection: 'row', paddingTop: 10, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
    actionButtonText: { color: PRIMARY_COLOR, fontWeight: 'bold', fontSize: 13 },
    floatingAddAddressButton: { backgroundColor: PRIMARY_COLOR, padding: 15, borderRadius: 10, width: '90%', alignSelf: 'center', marginBottom: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
    confirmButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
    receiptContainer: { paddingHorizontal: 15, paddingBottom: 100 },
    receiptHeader: { backgroundColor: '#fff', borderRadius: 15, padding: 25, alignItems: 'center', marginBottom: 15, elevation: 1 },
    receiptTitle: { fontSize: 24, fontWeight: 'bold', color: '#4CAF50', marginTop: 10 },
    receiptSubtitle: { fontSize: 14, color: '#666', marginTop: 5 },
    receiptSection: { backgroundColor: '#fff', borderRadius: 10, padding: 15, marginBottom: 15, elevation: 1 },
    receiptSectionHeader: { fontSize: 18, fontWeight: '700', color: PRIMARY_COLOR, marginBottom: 10, borderBottomWidth: 1, borderBottomColor: '#f0f0f0', paddingBottom: 8 },
    receiptItemRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
    receiptItemName: { flex: 3, fontSize: 15, color: TEXT_COLOR },
    receiptItemQty: { flex: 0.5, textAlign: 'right', fontSize: 15, color: '#999' },
    receiptItemPrice: { flex: 1.5, textAlign: 'right', fontSize: 15, fontWeight: '600', color: TEXT_COLOR },
    separatorReceipt: { height: 1, backgroundColor: '#f9f9f9', marginVertical: 2 },
    receiptTotalRow: { borderTopWidth: 1, borderTopColor: '#eee', marginTop: 10, paddingTop: 10 },
    receiptFooter: { textAlign: 'center', color: '#999', fontSize: 12, marginTop: 20 },
});