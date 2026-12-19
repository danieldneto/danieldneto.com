## Por que pensar em Offline-First desde o primeiro commit

Em aplicativos que lidam com documentos sensíveis — contratos, laudos, notas fiscais e digitalizações corporativas — enviar arquivos para servidores de terceiros adiciona latência, custo de banda e riscos de privacidade. Ao participar do desenvolvimento do **Capsys PDF**, o requisito central sempre foi claro: **todo o processamento precisa acontecer localmente no dispositivo**, mantendo fluidez de 60 FPS tanto no mobile quanto no desktop.

> Privacidade não deve ser uma opção paga ou um ajuste posterior. Quando o processamento acontece localmente, o documento nunca precisa sair das mãos do usuário.

---

## Combinando Flutter/Dart, Motor Nativo em C# e Google ML Kit

O Flutter com Dart entrega excelente produtividade para interface reativa em Android, iOS, Windows, macOS e Linux. Já para tarefas intensivas de manipulação estrutural de PDFs e reconhecimento óptico de caracteres (OCR), combinar um **motor nativo em C#** com o **Google ML Kit** traz performance consistente e alta precisão mesmo sem conexão com a internet.

### Mantendo a UI sempre fluida com processamento assíncrono

Executar OCR ou reordenação/compressão de dezenas de páginas na thread principal congela animações e gestos. Isolar o trabalho pesado fora da UI thread garante responsividade constante:

```dart
import 'package:google_mlkit_text_recognition/google_mlkit_text_recognition.dart';

Future<String> extractTextLocally(String imagePath) async {
  final inputImage = InputImage.fromFilePath(imagePath);
  final recognizer = TextRecognizer(script: TextRecognitionScript.latin);

  try {
    final recognized = await recognizer.processImage(inputImage);
    return recognized.text;
  } finally {
    await recognizer.close();
  }
}
```

### Integração limpa com o motor de PDF em C#

Separar a camada de interface (Flutter) do motor de manipulação de documentos (C#) por contratos bem definidos facilita testes unitários, manutenção independente e empacotamento por plataforma:

```csharp
public sealed class PdfProcessingResult
{
    public bool Success { get; init; }
    public int PageCount { get; init; }
    public string OutputPath { get; init; } = string.Empty;
}
```

## Camadas recomendadas para projetos Offline-First

| Camada | Responsabilidade | Tecnologias aplicadas |
| --- | --- | --- |
| Apresentação | UI responsiva mobile/desktop e fluxo de scanner | Flutter, Dart |
| Domínio | Regras de organização, assinatura e pipeline de páginas | Dart puro (testável) |
| Motor Nativo | Manipulação pesada, compressão e geração de PDFs | C# (.NET) |
| Reconhecimento | Extração local de texto em imagens e documentos | Google ML Kit (OCR) |
| Persistência | Metadados, histórico e cache seguro de arquivos | SQLite + FileSystem local |

## Cuidados essenciais de memória e empacotamento

1. **Libere recursos de OCR e streams**: sempre feche instâncias de `TextRecognizer` e `Stream` em blocos `try/finally` para evitar vazamento de memória em lotes grandes.
2. **Processe página por página**: evite carregar todas as páginas renderizadas em memória ao mesmo tempo em documentos extensos.
3. **Builds reproduzíveis**: automatize empacotamento e testes de regressão por plataforma em pipelines de CI/CD.

## Conclusão

Unir a agilidade de interface do Flutter, a robustez de um motor nativo em C# e a precisão offline do Google ML Kit permite entregar aplicativos rápidos, multiplataforma e focados em privacidade — abrindo e processando documentos instantaneamente mesmo sem acesso à internet.
