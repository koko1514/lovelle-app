# Lovelle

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
npm install
npx expo start
```

Press `w` to open it in a browser, or `a` for an Android emulator.

## Built with

React Native, Expo (Expo Router), TypeScript, and NativeWind.

## Where things are

| Folder | Contents |
| --- | --- |
| `app/` | One file per screen |
| `context/` | Cart, orders, wishlist, and language |
| `data/` | Products, search, and chat replies |
| `components/` | Bottom navigation |
