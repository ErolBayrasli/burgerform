

const app = new Vue({
    el: '#app',
    data: {
    
            cartItems: [
                {
                    id: 1,
                    name: "Cheese Burger",
                    options: ["Single Patty", "Extra Cheese"],
                    quantity: 1,
                    price: 10.29
                }
            ],
            
            menuItems: [
                {
                    id: 1,
                    name: 'Cheese Burger',
                    description: 'Quarter pound* 100% Angus beef with American cheese, lettuce, tomato, and ShackSauce.',
                    price: 10.29,
                    amount: 1,
                    availableOptions: ['Bacon', 'Cheese', 'Sauce'],
                    selectedOptions: [], 
                    optionPrice: 1.50
                },
                {
                    id: 2,
                    name: 'Veggie Burger',
                    description: 'Mushrooms, sweet potatoes, carrots, farro, and quinoa, topped with crispy onions and pickles.',
                    price: 11.79,
                    amount: 1,
                    availableOptions: ['Extra Sauce', 'Extra Pickles'],
                    selectedOptions: [],
                    optionPrice: 1.00
                },
                {
                    id: 3,
                    name: 'Korean BBQ Burger',
                    description: 'Angus beef topped with crispy sweet onions, fresh scallions, and savory Korean BBQ sauce.',
                    price: 9.99,
                    amount: 1,
                    availableOptions: ['Bacon', 'Cheese'],
                    selectedOptions: [],
                    optionPrice: 1.25
                }
            ],
            
            couponCode: '',
            appliedCoupon: null,
            couponMessage: ''
        
        },
        
        
        
        computed: {
            cartSubtotal(){
                let total = 0;
                for(let i=0; i < this.cartItems.length; i++){
                    total += this.cartItems[i].price * this.cartItems[i].quantity;
                }
                return total;
            },
            
            discountAmount() {
    if (!this.appliedCoupon) return 0;

    if (this.appliedCoupon === 'SAVE10') {
    
        let discount = this.cartSubtotal * 0.1;
    
        if (discount > 50) {
            discount = 50;
        }
    
        return discount;
    }
    
    return 0;
},

         deliveryFee() {
         if (this.appliedCoupon === 'FREESHIP') {
             return 0;
          }
         return 4.99;
        },
        
        total() {
    let total = this.cartSubtotal - this.discountAmount + this.deliveryFee;

    if (total < 0) {
        total = 0;
    }
    
    return total;
}
            
        },
        
        
        
        methods: {
        increaseQuantity(index) {
            this.cartItems[index].quantity += 1;
        },
        decreaseQuantity(index) {
            if (this.cartItems[index].quantity > 1) {
                this.cartItems[index].quantity -= 1;
            }
        },
        addToCart(menuIndex) {
            const menuItem = this.menuItems[menuIndex];
            const existing = this.cartItems.find(item => item.id === menuItem.id && JSON.stringify(item.options) === JSON.stringify(menuItem.selectedOptions));
            const optionTotal = (menuItem.selectedOptions.length * menuItem.optionPrice);
            if (existing) {
                existing.quantity += menuItem.amount;
            } else {
                this.cartItems.push({
                    id: menuItem.id,
                    name: menuItem.name,
                    options: [...menuItem.selectedOptions],
                    quantity: menuItem.amount,
                    price: menuItem.price + optionTotal
                });
            }
            this.menuItems[menuIndex].amount = 1;
            this.menuItems[menuIndex].selectedOptions = [];
        },
        removeFromCart(index) {
            this.cartItems.splice(index, 1);
        },
        incrementMenuQuantity(menuIndex) {
            this.menuItems[menuIndex].amount += 1;
        },
        decrementMenuQuantity(menuIndex) {
            if (this.menuItems[menuIndex].amount > 1) {
                this.menuItems[menuIndex].amount -= 1;
            }
        },
        applyCoupon() {
            const code = this.couponCode.trim().toUpperCase();
            if (!code) {
                this.couponMessage = 'Please enter a coupon code.';
                this.appliedCoupon = null;
                return;
            }
            if (['SAVE10', 'FREESHIP'].includes(code)) {
                this.appliedCoupon = code;
                this.couponMessage = code === 'SAVE10'
                    ? 'Coupon applied: 10% discount up to $50.'
                    : 'Coupon applied: free shipping.';
            } else {
                this.appliedCoupon = null;
                this.couponMessage = 'Invalid coupon code. Try SAVE10 or FREESHIP.';
            }
        },
        checkout() {
            alert('Checkout completed. Total: $' + this.total.toFixed(2));
        }
    }
        
        
    
});