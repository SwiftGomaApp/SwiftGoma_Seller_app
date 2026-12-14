import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useColorScheme } from "nativewind";
import { Text, View } from "react-native";

import { useThemeColors } from "@/core/theme";
import { Button } from "@/shared/ui/button";
import { DialogFrame, OtpPrompt } from "@/shared/ui/dialog";
import { AppSheet, SheetHeader } from "@/shared/ui/sheet";

import { useHomeViewModel } from "../../viewmodels/home.viewmodel";

export function HomeView() {
  const vm = useHomeViewModel();
  const { colorScheme } = useColorScheme();
  const colors = useThemeColors();

  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
      <Text
        accessibilityRole="header"
        className="text-center font-sans-bold text-[24px] text-foreground"
      >
        {vm.title}
      </Text>
      <Text className="mt-2 text-center font-sans text-[15px] text-muted-foreground">
        {vm.description}
      </Text>

      {/* Buttons preview */}
      <View className="mt-10 w-full gap-3">
        <Button label="Continuer" size="lg" fullWidth />
        <Button label="Annuler" variant="outline" size="lg" fullWidth />
        <Button label="Supprimer" variant="danger" size="lg" fullWidth />
        <Button label="Chargement" size="lg" fullWidth loading />

        <View className="mt-2 flex-row items-center justify-center gap-3">
          <Button label="Petit" size="sm" />
          <Button label="Désactivé" disabled />
          <Button
            variant="icon"
            icon={{ ios: "bell", android: "notifications" }}
            accessibilityLabel="Notifications"
          />
        </View>

        {/* Sheet preview */}
        <Button
          label="Ouvrir la feuille"
          variant="outline"
          size="lg"
          fullWidth
          onPress={() => vm.setSheetOpen(true)}
          style={{ marginTop: 8 }}
        />

        {/* Dialog preview */}
        <Button
          label="Ouvrir la boîte de dialogue"
          variant="outline"
          size="lg"
          fullWidth
          onPress={() => vm.setDialogOpen(true)}
        />
        <Button
          label="Saisir un code"
          variant="outline"
          size="lg"
          fullWidth
          onPress={() => vm.setOtpOpen(true)}
        />
      </View>

      <DialogFrame
        visible={vm.isDialogOpen}
        title="Exemple de boîte de dialogue"
        message="Voulez-vous confirmer cette action ?"
        onRequestClose={() => vm.setDialogOpen(false)}
        buttons={[
          {
            label: "Annuler",
            variant: "cancel",
            onPress: () => vm.setDialogOpen(false),
          },
          {
            label: "Confirmer",
            variant: "default",
            onPress: () => vm.setDialogOpen(false),
          },
        ]}
      />

      <OtpPrompt
        visible={vm.isOtpOpen}
        onVisibleChange={vm.setOtpOpen}
        title="Code de vérification"
        message="Saisissez le code à 6 chiffres reçu par SMS."
        loading={false}
        onVerify={() => vm.setOtpOpen(false)}
      />

      <AppSheet
        isOpen={vm.isSheetOpen}
        onOpenChange={vm.setSheetOpen}
        showDragIndicator
      >
        <View className="flex-1 px-6 pt-6">
          <SheetHeader
            icon={
              <SymbolView
                name={{ ios: "storefront", android: "storefront", web: "storefront" }}
                size={22}
                tintColor={colors.foreground}
              />
            }
            title="Exemple de feuille"
            description="Glissez vers le haut ou le bas pour changer la hauteur."
            onClose={() => vm.setSheetOpen(false)}
          />
          <Text className="mt-4 font-sans text-[15px] text-muted-foreground">
            Le contenu de la feuille s’affiche ici.
          </Text>
        </View>
      </AppSheet>
    </View>
  );
}
