import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [transactions, setTransactions] = useState([
    { id: '1', title: 'Salary', amount: 4500, type: 'income', category: 'Income' },
    { id: '2', title: 'Rent', amount: -1200, type: 'expense', category: 'Housing' },
    { id: '3', title: 'Groceries', amount: -156, type: 'expense', category: 'Food' },
    { id: '4', title: 'Uber', amount: -45, type: 'expense', category: 'Transport' },
  ]);

  const total = transactions.reduce((sum, t) => sum + t.amount, 0);
  const income = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const categories = [
    { name: 'Food', percent: 35, color: '#ef4444' },
    { name: 'Transport', percent: 20, color: '#3b82f6' },
    { name: 'Housing', percent: 30, color: '#8b5cf6' },
    { name: 'Other', percent: 15, color: '#6b7280' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>💰 FinanceAI</Text>
        <TouchableOpacity style={styles.addBtn}><Ionicons name="add" size={24} color="#fff" /></TouchableOpacity>
      </View>

      {/* Balance Card */}
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Total Balance</Text>
        <Text style={styles.balanceAmount}>${total.toLocaleString()}</Text>
        <View style={styles.incomeExpense}>
          <View style={styles.income}><Ionicons name="arrow-down" size={16} color="#10b981" /><Text style={styles.incomeText}>+${income}</Text></View>
          <View style={styles.expense}><Ionicons name="arrow-up" size={16} color="#ef4444" /><Text style={styles.expenseText}>-${expenses}</Text></View>
        </View>
      </View>

      {/* Categories */}
      <Text style={styles.sectionTitle}>Spending</Text>
      <View style={styles.categoriesCard}>
        {categories.map((cat, i) => (
          <View key={i} style={styles.categoryItem}>
            <View style={styles.categoryHeader}><Text style={styles.categoryName}>{cat.name}</Text><Text style={styles.categoryPercent}>{cat.percent}%</Text></View>
            <View style={styles.categoryBar}><View style={[styles.categoryFill, { width: cat.percent + '%', backgroundColor: cat.color }]} /></View>
          </View>
        ))}
      </View>

      {/* Transactions */}
      <Text style={styles.sectionTitle}>Recent</Text>
      <FlatList
        data={transactions}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={styles.transaction}>
            <View style={[styles.transIcon, { backgroundColor: item.amount > 0 ? '#10b98120' : '#ef444420' }]}>
              <Ionicons name={item.amount > 0 ? 'arrow-down' : 'arrow-up'} size={18} color={item.amount > 0 ? '#10b981' : '#ef4444'} />
            </View>
            <View style={styles.transInfo}>
              <Text style={styles.transTitle}>{item.title}</Text>
              <Text style={styles.transCategory}>{item.category}</Text>
            </View>
            <Text style={[styles.transAmount, { color: item.amount > 0 ? '#10b981' : '#fff' }]}>{item.amount > 0 ? '+' : ''}{item.amount}</Text>
          </View>
        )}
        style={styles.list}
      />

      <View style={styles.tabBar}>
        <View style={styles.tab}><Ionicons name="wallet" size={24} color="#10b981" /><Text style={[styles.tabText, {color:'#10b981'}]}>Home</Text></View>
        <View style={styles.tab}><Ionicons name="analytics" size={24} color="#666" /><Text style={styles.tabText}>Analytics</Text></View>
        <View style={styles.tab}><Ionicons name="person" size={24} color="#666" /><Text style={styles.tabText}>Profile</Text></View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0f' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  addBtn: { backgroundColor: '#1a1a2e', padding: 12, borderRadius: 12 },
  balanceCard: { backgroundColor: '#1a1a2e', margin: 16, padding: 24, borderRadius: 20 },
  balanceLabel: { color: '#666', fontSize: 14 },
  balanceAmount: { fontSize: 40, fontWeight: 'bold', color: '#fff', marginTop: 8 },
  incomeExpense: { flexDirection: 'row', marginTop: 16, gap: 24 },
  income: { flexDirection: 'row', alignItems: 'center' },
  incomeText: { color: '#10b981', fontSize: 16, marginLeft: 6 },
  expense: { flexDirection: 'row', alignItems: 'center' },
  expenseText: { color: '#ef4444', fontSize: 16, marginLeft: 6 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#fff', paddingHorizontal: 16, marginTop: 16 },
  categoriesCard: { backgroundColor: '#1a1a2e', margin: 16, padding: 16, borderRadius: 16 },
  categoryItem: { marginBottom: 12 },
  categoryHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  categoryName: { color: '#fff', fontSize: 14 },
  categoryPercent: { color: '#666', fontSize: 14 },
  categoryBar: { height: 6, backgroundColor: '#333', borderRadius: 3 },
  categoryFill: { height: '100%', borderRadius: 3 },
  list: { flex: 1, paddingHorizontal: 16 },
  transaction: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1a2e', padding: 16, borderRadius: 12, marginBottom: 8 },
  transIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  transInfo: { flex: 1, marginLeft: 12 },
  transTitle: { color: '#fff', fontSize: 15 },
  transCategory: { color: '#666', fontSize: 13, marginTop: 2 },
  transAmount: { fontSize: 16, fontWeight: '600' },
  tabBar: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#222', paddingBottom: 20, paddingTop: 8 },
  tab: { flex: 1, alignItems: 'center' },
  tabText: { color: '#666', fontSize: 11, marginTop: 4 },
});
