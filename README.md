# Lovelle

<p align="center">
  <img src=".github/banner.svg" alt="Lovelle. A dress shop in your pocket. Mobile app prototype." width="100%">
</p>

A mobile shopping app prototype for a fashion brand concept. I built the app for a friend's project, based on my friend's design.

![Welcome, home, product, and cart screens](docs/screens.jpg)

## What you can do

- Browse dresses, filter them by New, Popular, or Sale, and search by name, color, or style
- Open a product to see its photos, colors, sizes, and size chart
- Save dresses to a wishlist
- Add items to the cart, then choose which ones to check out
- Pick an address and a payment method, and place an order
- See the new order in My Orders, or buy a past order again
- Follow ready-made questions in the help chat
- Switch between English and Indonesian

## What is simulated

This is a prototype with no server behind it. Help chat replies, sign-in, the verification code, payment, and order tracking are simulated, and the products and profile are sample data. The cart and orders reset when the app closes.

## Run it

You need [Node.js](https://nodejs.org).

```bash
git clone https://github.com/koko1514/lovelle-app.git
cd lovelle-app
npm install
npx expo start
```

Press `w` to open it in a browser, or `a` for an Android emulator.

## Built with

<p>
  <img src=".github/tools/react-native.svg" alt="React Native" height="36">
  <img src=".github/tools/expo.svg" alt="Expo" height="36">
  <img src=".github/tools/typescript.svg" alt="TypeScript" height="36">
  <img src=".github/tools/nativewind.svg" alt="NativeWind" height="36">
</p>

## Where things are

| Folder | Contents |
| --- | --- |
| `app/` | One file per screen |
| `context/` | Cart, orders, wishlist, and language |
| `data/` | Products, search, and chat replies |
| `components/` | Bottom navigation |
